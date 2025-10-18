import React from 'react';

interface StatCardProps {
    title: string;
    value: string;
    description: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, description }) => {
  return (
    <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase">{title}</p>
        <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
    </div>
  );
};