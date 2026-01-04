
import React, { useState, useEffect } from 'react';
import { supabase } from './supabase';
import { ViewState, FollowUp, UserProfile } from './types';
import LandingScreen from './components/LandingScreen';
import Dashboard from './components/Dashboard';
import AddFollowUp from './components/AddFollowUp';
import FollowUpDetail from './components/FollowUpDetail';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  const [user, setUser] = useState<any>(null);
  const [followUps, setFollowUps] = useState<FollowUp[]>([]);
  const [selectedFollowUp, setSelectedFollowUp] = useState<FollowUp | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) setView('dashboard');
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        setView('dashboard');
      } else {
        setView('landing');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user && view === 'dashboard') {
      fetchFollowUps();
    }
  }, [user, view]);

  const fetchFollowUps = async () => {
    const { data, error } = await supabase
      .from('follow_ups')
      .select('*')
      .order('date', { ascending: true });
    
    if (!error && data) {
      setFollowUps(data as FollowUp[]);
    }
  };

  const handleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin
      }
    });
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setView('landing');
  };

  const navigateToDetail = (followUp: FollowUp) => {
    setSelectedFollowUp(followUp);
    setView('detail');
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background-light">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark overflow-x-hidden transition-colors">
      {view === 'landing' && <LandingScreen onSignIn={handleSignIn} />}
      
      {view === 'dashboard' && (
        <Dashboard 
          followUps={followUps} 
          onAdd={() => setView('add')} 
          onSelect={navigateToDetail}
          onSettings={() => setView('settings')}
        />
      )}

      {view === 'add' && (
        <AddFollowUp 
          onBack={() => setView('dashboard')} 
          onSave={fetchFollowUps} 
        />
      )}

      {view === 'detail' && selectedFollowUp && (
        <FollowUpDetail 
          followUp={selectedFollowUp} 
          onBack={() => setView('dashboard')}
          onUpdate={fetchFollowUps}
        />
      )}

      {view === 'settings' && user && (
        <Settings 
          user={user} 
          onBack={() => setView('dashboard')} 
          onSignOut={handleSignOut} 
        />
      )}
    </div>
  );
};

export default App;
