import React from 'react';
import { FollowUp } from '../types';

interface FollowUpListProps {
    followUps: FollowUp[];
    onSelect: (fu: FollowUp) => void;
    onOutcome: (e: React.MouseEvent, fu: FollowUp) => void;
}

const FollowUpList: React.FC<FollowUpListProps> = ({ followUps, onSelect, onOutcome }) => {
    return (
        <section>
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
                        role="button"
                        tabIndex={0}
                        onClick={() => onSelect(fu)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                onSelect(fu);
                            }
                        }}
                        className={`flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-2xl border-l-4 shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer ${fu.status === 'completed' ? 'border-l-slate-300' :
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
                        <div
                            className="flex flex-col items-end shrink-0 ml-4 group"
                        >
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${new Date(fu.date) < new Date() ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-500'
                                }`}>
                                {new Date(fu.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                            <div
                                onClick={(e) => onOutcome(e, fu)}
                                className={`mt-2 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors hover:scale-110 active:scale-95 ${fu.status === 'completed' ? 'bg-primary border-primary text-white' : 'border-slate-200 text-transparent hover:border-primary hover:text-primary/50'
                                    }`}>
                                <span className="material-symbols-outlined text-sm font-bold">check</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FollowUpList;
