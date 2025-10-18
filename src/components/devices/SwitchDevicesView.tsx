// src/components/devices/SwitchDevicesView.tsx
import React from 'react';

const SwitchDevicesView: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Switch Devices</h1>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
        <p className="text-slate-700 dark:text-slate-300">
          Manage your logged-in devices or switch between different authenticated devices.
        </p>
        {/* Add device management options here */}
        <ul className="mt-4 space-y-2">
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Currently logged in on Desktop Chrome</li>
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">View all active sessions</li>
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Log out from all other devices</li>
        </ul>
      </div>
    </div>
  );
};

export default SwitchDevicesView;