// src/components/order/OrderView.tsx
import React from 'react';

const OrderView: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Order Details</h1>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
        <p className="text-slate-700 dark:text-slate-300">
          Here you can view and manage all customer orders. You have 6 new orders!
        </p>
        {/* Add your order list/table here */}
        <ul className="mt-4 space-y-2">
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Order #001 - Widget Pro (New)</li>
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Order #002 - Service Pack (New)</li>
            <li className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md">Order #003 - Gadget (New)</li>
        </ul>
      </div>
    </div>
  );
};

export default OrderView;