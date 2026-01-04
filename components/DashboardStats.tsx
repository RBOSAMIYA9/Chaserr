import React, { useMemo } from 'react';
import { FollowUp } from '../types';

interface DashboardStatsProps {
    followUps: FollowUp[];
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ followUps }) => {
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
    );
};

export default DashboardStats;
