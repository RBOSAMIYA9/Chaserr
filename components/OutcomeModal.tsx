import React, { useState } from 'react';

interface OutcomeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (data: { outcome: string; date?: string; reason?: string; note?: string }) => void;
}

type OutcomeType = 'rescheduled' | 'done' | 'no-response';

const OutcomeModal: React.FC<OutcomeModalProps> = ({ isOpen, onClose, onConfirm }) => {
    const [outcome, setOutcome] = useState<OutcomeType>('rescheduled');
    const [date, setDate] = useState('');
    const [reason, setReason] = useState('');
    const [note, setNote] = useState('');

    if (!isOpen) return null;

    const handleConfirm = () => {
        onConfirm({ outcome, date, reason, note });
    };

    const reasons = [
        'Asked to call later',
        'Busy right now',
        'Waiting for confirmation',
        'Meeting postponed'
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
            <div className="fixed bottom-0 sm:relative sm:bottom-auto w-full sm:max-w-[480px] sm:w-[480px] bg-background-light dark:bg-background-dark sm:rounded-2xl rounded-t-2xl shadow-2xl z-50 flex flex-col max-h-[90vh] sm:max-h-[85vh] transition-transform duration-300 transform translate-y-0">
                <div className="flex sm:hidden w-full justify-center pt-3 pb-1">
                    <div className="h-1.5 w-12 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                </div>

                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800 shrink-0">
                    <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">What happened?</h2>
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className="p-2 -mr-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                    >
                        <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto scrollbar-hide p-6 space-y-6">
                    <div className="flex flex-col gap-3">
                        {/* Rescheduled Option */}
                        <label className="group relative block cursor-pointer">
                            <input
                                type="radio"
                                name="outcome"
                                value="rescheduled"
                                checked={outcome === 'rescheduled'}
                                onChange={() => setOutcome('rescheduled')}
                                className="peer sr-only"
                            />
                            <div className="flex items-center p-3 sm:p-4 rounded-xl border-2 border-transparent bg-gray-50 dark:bg-slate-800/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:shadow-sm">
                                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 mr-4 transition-colors group-hover:bg-gray-200 dark:group-hover:bg-gray-700 peer-checked:bg-primary/20 peer-checked:text-primary-content">
                                    <span className="material-symbols-outlined">event_repeat</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-slate-900 dark:text-white">Rescheduled</h3>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Set a new time for follow-up</p>
                                </div>
                                <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600 flex items-center justify-center peer-checked:border-primary peer-checked:bg-transparent">
                                    <div className={`w-2.5 h-2.5 rounded-full bg-primary transition-transform ${outcome === 'rescheduled' ? 'scale-100' : 'scale-0'}`}></div>
                                </div>
                            </div>
                        </label>

                        {/* Done Option */}
                        <label className="group relative block cursor-pointer">
                            <input
                                type="radio"
                                name="outcome"
                                value="done"
                                checked={outcome === 'done'}
                                onChange={() => setOutcome('done')}
                                className="peer sr-only"
                            />
                            <div className="flex items-center p-3 sm:p-4 rounded-xl border-2 border-transparent bg-gray-50 dark:bg-slate-800/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:shadow-sm">
                                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 mr-4 transition-colors group-hover:bg-gray-200 dark:group-hover:bg-gray-700 peer-checked:bg-primary/20 peer-checked:text-primary-content">
                                    <span className="material-symbols-outlined">check_circle</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-slate-900 dark:text-white">Done</h3>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Mark task as completed</p>
                                </div>
                                <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600 flex items-center justify-center peer-checked:border-primary peer-checked:bg-transparent">
                                    <div className={`w-2.5 h-2.5 rounded-full bg-primary transition-transform ${outcome === 'done' ? 'scale-100' : 'scale-0'}`}></div>
                                </div>
                            </div>
                        </label>

                        {/* No Response Option */}
                        <label className="group relative block cursor-pointer">
                            <input
                                type="radio"
                                name="outcome"
                                value="no-response"
                                checked={outcome === 'no-response'}
                                onChange={() => setOutcome('no-response')}
                                className="peer sr-only"
                            />
                            <div className="flex items-center p-3 sm:p-4 rounded-xl border-2 border-transparent bg-gray-50 dark:bg-slate-800/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:shadow-sm">
                                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 mr-4 transition-colors group-hover:bg-gray-200 dark:group-hover:bg-gray-700 peer-checked:bg-primary/20 peer-checked:text-primary-content">
                                    <span className="material-symbols-outlined">phone_missed</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-slate-900 dark:text-white">No Response</h3>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Client didn't answer</p>
                                </div>
                                <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600 flex items-center justify-center peer-checked:border-primary peer-checked:bg-transparent">
                                    <div className={`w-2.5 h-2.5 rounded-full bg-primary transition-transform ${outcome === 'no-response' ? 'scale-100' : 'scale-0'}`}></div>
                                </div>
                            </div>
                        </label>
                    </div>

                    {outcome === 'rescheduled' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-top-2 pt-2">
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-slate-500 dark:text-slate-400">New Date & Time</label>
                                <div className="relative">
                                    <input
                                        type="datetime-local"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        className="w-full h-12 px-4 py-3 bg-white dark:bg-surface-dark border border-gray-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow"
                                    />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                        <span className="material-symbols-outlined">calendar_month</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="block text-sm font-medium text-slate-500 dark:text-slate-400">Reason</label>
                                <div className="flex flex-wrap gap-2">
                                    {reasons.map((r) => (
                                        <button
                                            key={r}
                                            onClick={() => setReason(r)}
                                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${reason === r
                                                ? 'bg-primary/20 text-indigo-900 dark:text-white border-primary/30'
                                                : 'bg-white dark:bg-surface-dark text-slate-700 dark:text-slate-300 border-transparent hover:border-gray-200 dark:hover:border-slate-700'
                                                }`}
                                        >
                                            {r}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <label className="block text-sm font-medium text-slate-500 dark:text-slate-400">Note</label>
                                    <span className="text-xs text-slate-400">{note.length}/140</span>
                                </div>
                                <textarea
                                    value={note}
                                    onChange={(e) => setNote(e.target.value)}
                                    maxLength={140}
                                    className="w-full p-3 bg-white dark:bg-surface-dark border border-gray-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none h-24 text-base"
                                    placeholder="Add additional details..."
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-background-light dark:bg-background-dark rounded-b-2xl shrink-0 space-y-3">
                    <button
                        onClick={handleConfirm}
                        disabled={outcome === 'rescheduled' && !date}
                        className={`w-full h-12 flex items-center justify-center rounded-lg font-bold text-base transition-all shadow-sm shadow-primary/20 ${outcome === 'rescheduled' && !date
                            ? 'bg-slate-200 text-slate-400 cursor-not-allowed dark:bg-slate-800 dark:text-slate-600'
                            : 'bg-primary text-slate-900 hover:opacity-90 active:scale-[0.99]'
                            }`}
                    >
                        Update Follow-up
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OutcomeModal;
