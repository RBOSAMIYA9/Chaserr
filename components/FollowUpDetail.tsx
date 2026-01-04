

import React, { useState } from 'react';
import { FollowUp } from '../types';
import { supabase } from '../supabase';
import OutcomeModal from './OutcomeModal';

interface FollowUpDetailProps {
  followUp: FollowUp;
  onBack: () => void;
  onUpdate: () => void;
}

const FollowUpDetail: React.FC<FollowUpDetailProps> = ({ followUp, onBack, onUpdate }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isOutcomeModalOpen, setIsOutcomeModalOpen] = useState(false);

  // Parse notes into history entries
  const historyEntries = React.useMemo(() => {
    const entries: { date: string; content: string }[] = [];

    // Add creation entry
    entries.push({
      date: new Date(followUp.created_at).toLocaleString([], {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
      }),
      content: `Created follow-up: "${followUp.title}"`
    });

    if (followUp.notes) {
      // Use regex to find entries in format: [Timestamp] Content
      // The regex matches:
      // (?:^|\n\n) -> Start of string or double newline (separator)
      // \[(.*?)\]  -> Capture timestamp in brackets
      // \s*        -> Optional whitespace
      // ([\s\S]*?) -> Capture content (non-greedy), including newlines
      // (?=(?:\n\n\[|$)) -> Lookahead for next entry start or end of string
      const regex = /(?:^|\n\n)\[(.*?)\]\s*([\s\S]*?)(?=(?:\n\n\[|$))/g;

      let match;
      let lastIndex = 0;

      while ((match = regex.exec(followUp.notes)) !== null) {
        if (match[1] && match[2]) {
          entries.push({
            date: match[1],
            content: match[2].trim()
          });
        }
        lastIndex = regex.lastIndex;
      }

      // If no matches found but there is content, or if there's content at the start that didn't match
      // (though the regex handles start of string, legacy notes might not have brackets)
      if (entries.length === 1 && followUp.notes.trim() && !regex.test(followUp.notes)) {
        // Fallback for legacy notes without timestamp format
        entries.push({
          date: 'Note',
          content: followUp.notes.trim()
        });
      }
    }

    // Reverse to show newest first
    return entries.reverse();
  }, [followUp.notes, followUp.created_at, followUp.title]);

  const lastNote = historyEntries.length > 0 ? historyEntries[0] : null;

  const handleOutcome = async (data: { outcome: string; date?: string; reason?: string; note?: string }) => {
    setIsUpdating(true);
    let updates: any = {};
    let notificationMsg = '';

    // Prepare the new history entry content
    // We want to combine the action (outcome) and the optional user note into one entry
    const timestamp = new Date().toLocaleString();
    let entryContent = '';

    if (data.outcome === 'done') {
      updates = { status: 'completed' };
      notificationMsg = 'Marked as completed';
      entryContent = 'Marked as completed';
    } else if (data.outcome === 'rescheduled') {
      if (data.date) {
        updates = {
          date: data.date,
        };
        entryContent = `Rescheduled to ${new Date(data.date).toLocaleDateString()}${data.reason ? ` (${data.reason})` : ''}`;
        notificationMsg = 'Rescheduled successfully';
      }
    } else if (data.outcome === 'no-response') {
      updates = {
        status: 'no-response',
      };
      entryContent = 'Logged no response';
      notificationMsg = 'Logged no response';
    }

    // Append user note if provided
    if (data.note && data.note.trim()) {
      if (entryContent) {
        // If we have an action, append note on new line for clarity
        entryContent += `\n${data.note.trim()}`;
      } else {
        entryContent = data.note.trim();
      }
    }

    // If we have content to add to history
    if (entryContent) {
      let newNotes = followUp.notes || '';
      const prefix = newNotes ? '\n\n' : '';
      // Format: [Timestamp] Content
      const fullEntry = `[${timestamp}] ${entryContent}`;

      updates.notes = `${newNotes}${prefix}${fullEntry}`;
    }

    if (Object.keys(updates).length > 0) {
      const { error } = await supabase
        .from('follow_ups')
        .update(updates)
        .eq('id', followUp.id);

      if (!error) {
        onUpdate();
        onBack();
      } else {
        console.error('Error updating follow-up:', error);
        // Optionally handle error UI
      }
    }

    setIsUpdating(false);
    setIsOutcomeModalOpen(false);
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

        {lastNote && (
          <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 border border-slate-100 dark:border-slate-800 mb-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Last Note</h3>
              <span className="text-xs text-slate-400">{lastNote.date}</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{lastNote.content}</p>

            {(followUp.stage) && (
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
                {followUp.stage && (
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400">Stage</span>
                    <span className="font-bold text-slate-900 dark:text-white">{followUp.stage}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* History Section */}
        <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden mb-6">
          <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">History</h3>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {historyEntries.map((entry, index) => (
              <div key={index} className="p-4 flex gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 shrink-0"></div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{entry.date}</p>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{entry.content}</p>
                </div>
              </div>
            ))}
            {historyEntries.length === 0 && (
              <div className="p-4 text-center text-slate-500 text-sm">No history yet</div>
            )}
          </div>
        </div>

      </main>

      <div className="fixed bottom-0 left-0 right-0 p-5 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md max-w-md mx-auto">
        <button
          onClick={() => setIsOutcomeModalOpen(true)}
          disabled={followUp.status === 'completed' || isUpdating}
          className={`w-full h-14 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98] ${followUp.status === 'completed'
            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
            : 'bg-primary text-slate-900 shadow-glow'
            }`}
        >
          <span className="material-symbols-outlined filled">check_circle</span>
          {followUp.status === 'completed' ? 'Done' : isUpdating ? 'Updating...' : 'Mark as Done'}
        </button>
      </div>

      <OutcomeModal
        isOpen={isOutcomeModalOpen}
        onClose={() => setIsOutcomeModalOpen(false)}
        onConfirm={handleOutcome}
      />
    </div>
  );
};

export default FollowUpDetail;
