
import React, { useState } from 'react';
import { FollowUp } from '../types';
import OutcomeModal from './OutcomeModal';
import { supabase } from '../supabase';
import Loader from './Loader';
import DashboardStats from './DashboardStats';
import FollowUpList from './FollowUpList';
import EmptyState from './EmptyState';

interface DashboardProps {
  followUps: FollowUp[];
  onAdd: () => void;
  onSelect: (fu: FollowUp) => void;
  onSettings: () => void;
  onRefresh: () => void;
  loading?: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ followUps, onAdd, onSelect, onSettings, onRefresh, loading }) => {
  const [selectedFollowUp, setSelectedFollowUp] = useState<FollowUp | null>(null);
  const [isOutcomeModalOpen, setIsOutcomeModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleOpenOutcome = (e: React.MouseEvent, fu: FollowUp) => {
    e.stopPropagation();
    if (fu.status === 'completed') return;
    setSelectedFollowUp(fu);
    setIsOutcomeModalOpen(true);
  };

  const handleOutcome = async (data: { outcome: string; date?: string; reason?: string; note?: string }) => {
    if (!selectedFollowUp) return;
    setIsUpdating(true);

    let updates: any = {};

    // Append new note to existing notes if provided
    let newNotes = selectedFollowUp.notes || '';
    if (data.note) {
      const timestamp = new Date().toLocaleString();
      newNotes = `${newNotes}\n\n[${timestamp}] ${data.note}`;
    }

    if (data.outcome === 'done') {
      updates = { status: 'completed', notes: newNotes };
    } else if (data.outcome === 'rescheduled') {
      if (data.date) {
        updates = {
          date: data.date,
          notes: newNotes + (data.reason ? `\n(Rescheduled: ${data.reason})` : '')
        };
      }
    } else if (data.outcome === 'no-response') {
      updates = {
        status: 'no-response',
        notes: newNotes
      };
    }

    if (Object.keys(updates).length > 0) {
      const { error } = await supabase
        .from('follow_ups')
        .update(updates)
        .eq('id', selectedFollowUp.id);

      if (!error) {
        onRefresh();
      } else {
        console.error('Error updating follow-up:', error);
      }
    }

    setIsUpdating(false);
    setIsOutcomeModalOpen(false);
    setSelectedFollowUp(null);
  };

  if (loading) {
    return <Loader />;
  }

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
        <DashboardStats followUps={followUps} />

        {followUps.length === 0 ? (
          <EmptyState onAdd={onAdd} />
        ) : (
          <FollowUpList
            followUps={followUps}
            onSelect={onSelect}
            onOutcome={handleOpenOutcome}
          />
        )}
      </main>

      {followUps.length > 0 && (
        <button
          onClick={onAdd}
          aria-label="Add Follow-up"
          className="fixed bottom-8 right-6 w-14 h-14 bg-primary rounded-full shadow-glow flex items-center justify-center text-slate-900 active:scale-95 transition-all z-40"
        >
          <span className="material-symbols-outlined text-3xl font-bold">add</span>
        </button>
      )}

      <OutcomeModal
        isOpen={isOutcomeModalOpen}
        onClose={() => setIsOutcomeModalOpen(false)}
        onConfirm={handleOutcome}
      />
    </div>
  );
};

export default Dashboard;
