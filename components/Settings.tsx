

import React, { useState } from 'react';
import SignOutConfirmationModal from './SignOutConfirmationModal';

interface SettingsProps {
  user: any;
  onBack: () => void;
  onSignOut: () => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onBack, onSignOut }) => {
  const [isSignOutModalOpen, setIsSignOutModalOpen] = useState(false);
  const profile = user?.user_metadata;

  const handleSignOutClick = () => {
    setIsSignOutModalOpen(true);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background-light dark:bg-background-dark flex flex-col relative">
      <header className="sticky top-0 z-20 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md flex items-center justify-between px-4 py-4 pt-12">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
          <span className="material-symbols-outlined text-slate-700 dark:text-white">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Settings</h2>
        <div className="w-10"></div>
      </header>

      <main className="px-5 py-8 space-y-10">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <img
              src={profile?.avatar_url || 'https://picsum.photos/200'}
              className="w-24 h-24 rounded-full shadow-lg ring-4 ring-white dark:ring-slate-700"
              alt="Profile"
            />
            <button className="absolute bottom-0 right-0 p-1.5 bg-primary rounded-full border-2 border-white dark:border-slate-800">
              <span className="material-symbols-outlined text-white text-xs font-bold">edit</span>
            </button>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{profile?.full_name || 'User'}</h2>
          <p className="text-slate-500">{user?.email}</p>
        </div>

        <section className="space-y-4">
          <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest px-2">Notifications</h3>
          <div className="bg-white dark:bg-surface-dark rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm divide-y divide-slate-50 dark:divide-slate-800">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-500">
                  <span className="material-symbols-outlined text-xl">notifications</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white">Push Notifications</span>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-orange-50 dark:bg-orange-900/20 rounded-full flex items-center justify-center text-orange-500">
                  <span className="material-symbols-outlined text-xl">schedule</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white">Daily Reminder</span>
              </div>
              <div className="flex items-center bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg text-sm font-bold text-slate-700 dark:text-slate-300">
                08:00 AM <span className="material-symbols-outlined text-sm ml-1">expand_more</span>
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 px-2">You will receive a daily summary of your activity at this time.</p>
        </section>

        <section>
          <button
            onClick={handleSignOutClick}
            className="w-full flex items-center justify-center gap-3 p-5 rounded-2xl bg-white dark:bg-surface-dark text-red-500 font-bold border border-slate-100 dark:border-slate-800 shadow-sm active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">logout</span>
            Sign Out
          </button>
        </section>
      </main>

      <footer className="mt-auto py-10 text-center">
        <div className="flex justify-center gap-6 text-xs text-slate-400 font-bold mb-2">
          <a href="#">Privacy Policy</a>
          <span>•</span>
          <a href="#">Terms of Service</a>
        </div>
        <p className="text-[10px] text-slate-300 font-black tracking-widest uppercase">Chasr V1.0.2</p>
      </footer>

      <SignOutConfirmationModal
        isOpen={isSignOutModalOpen}
        onClose={() => setIsSignOutModalOpen(false)}
        onConfirm={onSignOut}
      />
    </div>
  );
};

export default Settings;

