// src/components/pipeline/PipelineColumn.tsx
import React from 'react';
import { Deal, PipelineStage } from '../../types'; // Path remains correct

interface PipelineColumnProps {
  stage: PipelineStage;
  deals: Deal[];
}

const getStageTitle = (stage: PipelineStage): string => {
  // CORRECTED: Call .replace() on stage.name, not the stage object itself
  return stage.name.replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
};

export const PipelineColumn: React.FC<PipelineColumnProps> = ({ stage, deals }) => {
  return (
    <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-4 shadow-md min-w-[280px]">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">
        {getStageTitle(stage)} ({deals.length})
      </h3>
      <div className="space-y-3">
        {deals.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">No deals in this stage.</p>
        ) : (
          deals.map(deal => (
            <div key={deal.id} className="bg-white dark:bg-slate-700 p-3 rounded-md shadow-sm border border-slate-200 dark:border-slate-600">
              <h4 className="font-medium text-slate-900 dark:text-white">{deal.name}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">${deal.amount.toLocaleString()}</p>
              {/* CORRECTED: Check for deal.clientName existence before rendering */}
              {deal.clientName && <p className="text-xs text-slate-500 dark:text-slate-400">Client: {deal.clientName}</p>}
              {/* Add more deal details here */}
            </div>
          ))
        )}
      </div>
    </div>
  );
};