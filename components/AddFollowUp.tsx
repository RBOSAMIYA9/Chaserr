
import React, { useState } from 'react';
import { supabase } from '../supabase';
import { FollowUpMethod } from '../types';

interface AddFollowUpProps {
  onBack: () => void;
  onSave: () => void;
}

const AddFollowUp: React.FC<AddFollowUpProps> = ({ onBack, onSave }) => {
  const [title, setTitle] = useState('');
  const [contact, setContact] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16));
  const [method, setMethod] = useState<FollowUpMethod>('call');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSave = async () => {
    if (!title) return;
    setIsSubmitting(true);

    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { error } = await supabase.from('follow_ups').insert({
      user_id: session.user.id,
      title,
      contact,
      date: new Date(date).toISOString(),
      method,
      notes,
      status: 'pending',
      priority: false
    });

    if (!error) {
      onSave();
      onBack();
    }
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background-light dark:bg-background-dark flex flex-col relative pb-24">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md flex items-center justify-between px-4 py-4 pt-12">
        <button onClick={onBack} className="text-slate-500 font-medium px-2">Cancel</button>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">New Follow-up</h2>
        <button
          onClick={handleSave}
          disabled={!title || isSubmitting}
          className="text-primary font-bold px-2 disabled:opacity-50"
        >
          {isSubmitting ? '...' : 'Save'}
        </button>
      </header>

      <main className="px-5 py-6 space-y-8 overflow-y-auto flex-1">
        <p className="text-slate-500 text-sm">Enter details for your next action.</p>

        <div className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-bold text-slate-700 dark:text-slate-300">Title <span className="text-primary">*</span></label>
            <input
              id="title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g., Q3 Sales Review"
              className="w-full h-14 bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800 rounded-xl focus:ring-primary focus:border-primary px-4"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="contact" className="text-sm font-bold text-slate-700 dark:text-slate-300">Contact (Optional)</label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">person</span>
              <input
                id="contact"
                value={contact}
                onChange={e => setContact(e.target.value)}
                placeholder="Person or Company name"
                className="w-full h-14 pl-12 bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800 rounded-xl focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="date" className="text-sm font-bold text-slate-700 dark:text-slate-300">Follow-up Date</label>
            <input
              id="date"
              type="datetime-local"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full h-14 bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800 rounded-xl focus:ring-primary focus:border-primary px-4"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Preferred Method</label>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              {(['call', 'whatsapp', 'email'] as FollowUpMethod[]).map(m => (
                <button
                  key={m}
                  onClick={() => setMethod(m)}
                  className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-all ${method === m ? 'bg-primary text-slate-900 shadow-sm' : 'text-slate-500'
                    }`}
                >
                  <span className="material-symbols-outlined text-sm">
                    {m === 'call' ? 'call' : m === 'whatsapp' ? 'chat' : 'mail'}
                  </span>
                  <span className="capitalize">{m}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Add details here..."
              rows={4}
              className="w-full bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800 rounded-xl focus:ring-primary focus:border-primary p-4 resize-none"
            />
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-5 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 max-w-md mx-auto">
        <button
          onClick={handleSave}
          disabled={!title || isSubmitting}
          className="w-full h-14 bg-primary text-slate-900 font-bold text-lg rounded-xl shadow-glow flex items-center justify-center active:scale-[0.98] transition-all disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : 'Save Follow-up'}
        </button>
      </div>
    </div>
  );
};

export default AddFollowUp;
