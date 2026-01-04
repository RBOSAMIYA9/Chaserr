import React from 'react';

interface EmptyStateProps {
    onAdd: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ onAdd }) => {
    return (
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
    );
};

export default EmptyState;
