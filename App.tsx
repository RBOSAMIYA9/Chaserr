
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useParams, useLocation } from 'react-router-dom';
import { supabase } from './supabase';
import { FollowUp } from './types';
import LandingScreen from './components/LandingScreen';
import Dashboard from './components/Dashboard';
import AddFollowUp from './components/AddFollowUp';
import FollowUpDetail from './components/FollowUpDetail';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [followUps, setFollowUps] = useState<FollowUp[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        // Just set state, navigation happens in components or protected routes usually
        // But here we might want to redirect if on landing
        if (location.pathname === '/') {
          navigate('/dashboard');
        }
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        if (location.pathname === '/') {
          navigate('/dashboard');
        }
      } else {
        navigate('/');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]); // NOTE: dependency on location would cause loop? No, just checking initial.
  // Actually, we only want to redirect if we JUST authenticated and we are on Landing.
  // If we are already on dashboard, don't redirect.
  // location in dep array?
  // If location changes, we don't need to re-check auth logic usually.
  // But if we use 'location' inside useEffect, we should include it or silience linter.
  // But checking location inside useEffect with empty deps (or [navigate]) uses initial location closure if not included?
  // No, 'location' from scope updates on re-render.
  // But useEffect runs only on mount (and navigate change).
  // So it captures initial location.
  // This is what we want! We check WHERE WE ARE when App mounts.

  useEffect(() => {
    if (user) {
      fetchFollowUps();
    }
  }, [user]);

  const fetchFollowUps = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('follow_ups')
      .select('*')
      .order('date', { ascending: true });

    if (!error && data) {
      setFollowUps(data as FollowUp[]);
    }
    setLoading(false);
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
    navigate('/');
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
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingScreen onSignIn={handleSignIn} />} />

        <Route path="/dashboard" element={
          user ? (
            <Dashboard
              followUps={followUps}
              onAdd={() => navigate('/add')}
              onSelect={(item) => navigate(`/follow-up/${item.id}`)}
              onSettings={() => navigate('/settings')}
              onRefresh={fetchFollowUps}
              loading={loading}
            />
          ) : <Navigate to="/" />
        } />

        <Route path="/add" element={
          user ? (
            <AddFollowUp
              onBack={() => navigate('/dashboard')}
              onSave={async () => {
                await fetchFollowUps();
                navigate('/dashboard');
              }}
            />
          ) : <Navigate to="/" />
        } />

        <Route path="/follow-up/:id" element={
          user ? (
            <FollowUpWrapper
              followUps={followUps}
              onBack={() => navigate('/dashboard')}
              onUpdate={fetchFollowUps}
            />
          ) : <Navigate to="/" />
        } />

        <Route path="/settings" element={
          user ? (
            <Settings
              user={user}
              onBack={() => navigate('/dashboard')}
              onSignOut={handleSignOut}
            />
          ) : <Navigate to="/" />
        } />
      </Routes>
    </div>
  );
};

export default App;

const FollowUpWrapper: React.FC<{
  followUps: FollowUp[];
  onBack: () => void;
  onUpdate: () => Promise<void>;
}> = ({ followUps, onBack, onUpdate }) => {
  const { id } = useParams();
  const followUp = followUps.find(f => f.id === id);

  if (!followUp) {
    return (
      <div className="flex h-screen items-center justify-center bg-background-light dark:bg-background-dark">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  return (
    <FollowUpDetail
      followUp={followUp}
      onBack={onBack}
      onUpdate={onUpdate}
    />
  );
};
