import React from 'react';
import { Deal } from '../../types';

interface DealCardProps {
  deal: Deal;
}

export const DealCard: React.FC<DealCardProps> = ({ deal }) => {
  return (
    <div className="bg-white dark:bg-slate-700 p-4 rounded-md shadow hover:shadow-lg transition-shadow cursor-pointer border border-slate-200 dark:border-slate-600">
      <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-100">{deal.title}</h4>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{deal.customerId ? `Customer ID: ${deal.customerId}` : 'New Prospect'}</p>
      <div className="mt-3 flex justify-between items-center">
        <p className="text-sm font-bold text-primary">${deal.value.toLocaleString()}</p>
        <p className="text-xs text-slate-400 dark:text-slate-300">Due: {new Date(deal.closeDate).toLocaleDateString()}</p>
      </div>
    </div>
  );
};