
import React, { useMemo } from 'react';
import { FollowUp } from '../types';

interface DashboardProps {
  followUps: FollowUp[];
  onAdd: () => void;
  onSelect: (fu: FollowUp) => void;
  onSettings: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ followUps, onAdd, onSelect, onSettings }) => {
  const stats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return {
      overdue: followUps.filter(f => new Date(f.date) < today && f.status === 'pending').length,
      today: followUps.filter(f => {
        const d = new Date(f.date);
        return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
      }).length,
      upcoming: followUps.filter(f => new Date(f.date) > new Date()).length
    };
  }, [followUps]);

  return (
    <div className="max-w-md mx-auto flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-20">
      <header className="sticky top-0 z-30 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md px-6 py-6 pt-12">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Chasr<span className="text-primary">.</span>
          </h1>
          <div className="flex items-center gap-3">
            <div className="h-10 px-4 flex items-center gap-2 bg-white dark:bg-surface-dark rounded-full shadow-sm border border-slate-100 dark:border-slate-800">
              <span className="material-symbols-outlined text-primary text-[20px] filled">calendar_today</span>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Oct 24</p>
            </div>
            <button 
              onClick={onSettings}
              className="h-10 w-10 flex items-center justify-center bg-white dark:bg-surface-dark rounded-full shadow-sm border border-slate-100 dark:border-slate-800 text-slate-500"
            >
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </div>
      </header>

      <main className="px-5 space-y-8 pt-4">
        <section className="grid grid-cols-3 gap-3">
          <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-2xl border border-red-100 dark:border-red-900/30 flex flex-col items-center justify-center">
            <span className="text-[10px] font-bold uppercase text-red-600 tracking-wider">Overdue</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">{stats.overdue}</span>
          </div>
          <div className="bg-green-50 dark:bg-green-900/10 p-4 rounded-2xl border border-green-100 dark:border-green-900/30 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5"></div>
            <span className="text-[10px] font-bold uppercase text-primary tracking-wider relative z-10">Today</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white relative z-10">{stats.today}</span>
          </div>
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Upcoming</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">{stats.upcoming}</span>
          </div>
        </section>

        <section>
          {followUps.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in">
              <div className="w-40 h-40 bg-white dark:bg-surface-dark rounded-3xl flex items-center justify-center shadow-soft border border-slate-100 dark:border-slate-800 mb-8">
                <span className="material-symbols-outlined text-primary text-6xl opacity-50">checklist_rtl</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No follow-ups yet</h2>
              <p className="text-slate-500 max-w-xs mx-auto mb-8">Add your first follow-up and Chasr will remind you when to act.</p>
              <button 
                onClick={onAdd}
                className="w-full bg-primary h-14 rounded-xl flex items-center justify-center gap-2 font-bold text-slate-900 shadow-glow active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined">add</span>
                Add Follow-up
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  All Follow-ups
                  <span className="text-xs bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded-full text-slate-500">{followUps.length}</span>
                </h3>
                <button className="text-primary text-sm font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">sort</span> Sort
                </button>
              </div>
              <div className="space-y-3">
                {followUps.map(fu => (
                  <div 
                    key={fu.id}
                    onClick={() => onSelect(fu)}
                    className={`flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-2xl border-l-4 shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer ${
                      fu.status === 'completed' ? 'border-l-slate-300' : 
                      new Date(fu.date) < new Date() ? 'border-l-red-500' : 'border-l-primary'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-900 dark:text-white truncate">{fu.title}</p>
                      <div className="flex items-center gap-1 text-slate-400 text-sm">
                        <span className="material-symbols-outlined text-sm">
                          {fu.method === 'call' ? 'call' : fu.method === 'whatsapp' ? 'chat' : 'mail'}
                        </span>
                        <span className="truncate">{fu.contact || 'No Contact'}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end shrink-0 ml-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        new Date(fu.date) < new Date() ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-500'
                      }`}>
                        {new Date(fu.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <div className={`mt-2 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors ${
                        fu.status === 'completed' ? 'bg-primary border-primary text-white' : 'border-slate-200 text-transparent'
                      }`}>
                        <span className="material-symbols-outlined text-sm font-bold">check</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </main>

      {followUps.length > 0 && (
        <button 
          onClick={onAdd}
          className="fixed bottom-8 right-6 w-14 h-14 bg-primary rounded-full shadow-glow flex items-center justify-center text-slate-900 active:scale-95 transition-all z-40"
        >
          <span className="material-symbols-outlined text-3xl font-bold">add</span>
        </button>
      )}
    </div>
  );
};

export default Dashboard;
