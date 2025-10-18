// src/components/shared/SupportView.tsx
import React from 'react';

const SupportView: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Support & Help</h1>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
        <p className="text-slate-700 dark:text-slate-300">
          Find answers to your questions, submit tickets, or contact our support team.
        </p>
        {/* Add support resources here */}
        <ul className="mt-4 space-y-2">
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">FAQ Section</li>
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Submit a New Ticket</li>
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Contact Live Chat</li>
        </ul>
      </div>
    </div>
  );
};

export default SupportView;