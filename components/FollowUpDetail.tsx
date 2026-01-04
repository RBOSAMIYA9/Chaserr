
import React, { useState } from 'react';
import { FollowUp } from '../types';
import { supabase } from '../supabase';

interface FollowUpDetailProps {
  followUp: FollowUp;
  onBack: () => void;
  onUpdate: () => void;
}

const FollowUpDetail: React.FC<FollowUpDetailProps> = ({ followUp, onBack, onUpdate }) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleMarkDone = async () => {
    setIsUpdating(true);
    const { error } = await supabase
      .from('follow_ups')
      .update({ status: 'completed' })
      .eq('id', followUp.id);

    if (!error) {
      onUpdate();
      onBack();
    }
    setIsUpdating(false);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background-light dark:bg-background-dark flex flex-col relative pb-24">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md flex items-center justify-between px-4 py-4 pt-12">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
          <span className="material-symbols-outlined text-slate-700 dark:text-white">arrow_back_ios_new</span>
        </button>
        <h2 className="text-slate-900 dark:text-white font-bold">Follow-up Details</h2>
        <button className="p-2">
          <span className="material-symbols-outlined text-slate-700 dark:text-white">more_horiz</span>
        </button>
      </header>

      <main className="px-5 py-6 overflow-y-auto">
        <div className="flex flex-col items-center text-center mb-10">
          {followUp.priority && (
            <div className="mb-4">
              <span className="bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-red-100">
                High Priority
              </span>
            </div>
          )}
          <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-1">{followUp.title}</h1>
          <p className="text-slate-500 font-medium">{followUp.contact || 'No Contact Specified'}</p>
          
          <div className="mt-6 flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-lg font-bold text-sm">
            <span className="material-symbols-outlined text-sm">schedule</span>
            Due {new Date(followUp.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-10">
          <button className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm active:scale-95 transition-all">
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-600">
              <span className="material-symbols-outlined filled">call</span>
            </div>
            <span className="text-[10px] font-bold uppercase text-slate-400">Call</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm active:scale-95 transition-all">
            <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-600">
              <span className="material-symbols-outlined">chat</span>
            </div>
            <span className="text-[10px] font-bold uppercase text-slate-400">WhatsApp</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm active:scale-95 transition-all">
            <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center text-purple-600">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <span className="text-[10px] font-bold uppercase text-slate-400">Email</span>
          </button>
        </div>

        {followUp.notes && (
          <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 border border-slate-100 dark:border-slate-800 mb-6 shadow-sm">
            <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3">Notes</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{followUp.notes}</p>
          </div>
        )}

        {followUp.deal_value && (
          <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 border border-slate-100 dark:border-slate-800 mb-6 shadow-sm flex gap-6">
            <div className="flex-1">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Deal Value</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">${followUp.deal_value.toLocaleString()}</p>
            </div>
            <div className="w-px bg-slate-100 dark:bg-slate-800"></div>
            <div className="flex-1">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Stage</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">{followUp.stage || 'N/A'}</p>
            </div>
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-5 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md max-w-md mx-auto">
        <button 
          onClick={handleMarkDone}
          disabled={followUp.status === 'completed' || isUpdating}
          className={`w-full h-14 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98] ${
            followUp.status === 'completed' 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-primary text-slate-900 shadow-glow'
          }`}
        >
          <span className="material-symbols-outlined filled">check_circle</span>
          {followUp.status === 'completed' ? 'Done' : isUpdating ? 'Updating...' : 'Mark as Done'}
        </button>
      </div>
    </div>
  );
};

export default FollowUpDetail;
