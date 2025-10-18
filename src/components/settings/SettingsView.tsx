// src/components/settings/SettingsView.tsx
import React from 'react';

const SettingsView: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Application Settings</h1>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
        <p className="text-slate-700 dark:text-slate-300">
          Manage your profile, team, integrations, and application preferences.
        </p>
        {/* Add settings options here */}
        <ul className="mt-4 space-y-2">
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Profile & Security</li>
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Team Management</li>
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Billing</li>
        </ul>
      </div>
    </div>
  );
};

export default SettingsView;