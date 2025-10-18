// src/components/activities/ActivitiesView.tsx
import React from 'react';

const ActivitiesView: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Recent Activities</h1>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
        <p className="text-slate-700 dark:text-slate-300">
          A timeline of all recent interactions, calls, emails, and tasks.
        </p>
        {/* Add your activity feed here */}
        <ul className="mt-4 space-y-2">
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Call with Jane Doe (Leads) - 1 hour ago</li>
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Email sent to Company X (Pipeline) - 3 hours ago</li>
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Task completed: "Review Q4 Report"</li>
        </ul>
      </div>
    </div>
  );
};

export default ActivitiesView;