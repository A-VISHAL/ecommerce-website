// src/components/dashboard/DashboardView.tsx
import React from 'react';

interface DashboardViewProps {
  userEmail: string;
}

const DashboardView: React.FC<DashboardViewProps> = ({ userEmail }) => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Dashboard Overview</h1>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
        <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">Welcome, <span className="font-semibold">{userEmail}</span>!</p>
        <p className="text-slate-600 dark:text-slate-400">This is your main dashboard where you'll find key metrics, recent activities, and quick access to your CRM tools.</p>
        {/* Add more dashboard widgets here */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            <div className="bg-cyan-50 dark:bg-cyan-900/50 p-4 rounded-md shadow-sm">
                <h3 className="font-semibold text-cyan-800 dark:text-cyan-200">Total Leads</h3>
                <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400 mt-2">1,234</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/50 p-4 rounded-md shadow-sm">
                <h3 className="font-semibold text-green-800 dark:text-green-200">Closed Won</h3>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">$250,000</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/50 p-4 rounded-md shadow-sm">
                <h3 className="font-semibold text-purple-800 dark:text-purple-200">Active Deals</h3>
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">45</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;