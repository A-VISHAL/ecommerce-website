import React, { useState, useMemo, useEffect } from 'react';
import { Order, OrderStatus, Category } from '../../types';
import { Icon } from '../shared/Icon';
import { Badge } from '../shared/Badge';
import * as api from '../../services/api';
import { LoadingSpinner } from '../shared/LoadingSpinner';


const statusTabs: { name: OrderStatus | 'All Orders'; count: number }[] = [
    { name: 'All Orders', count: 80 },
    { name: OrderStatus.PREPARED, count: 10 },
    { name: OrderStatus.DELIVERED, count: 20 },
    { name: OrderStatus.COMPLETED, count: 50 },
];

const categories: Category[] = ['All Category', 'Bedroom', 'Cafe', 'Office', 'Kitchen'];

const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
        case OrderStatus.DELIVERED:
            return <Badge text="Delivered" className="bg-emerald-100 text-emerald-700" />;
        case OrderStatus.PREPARED:
            return <Badge text="Prepared" className="bg-amber-100 text-amber-700" />;
        case OrderStatus.COMPLETED:
            return <Badge text="Completed" className="bg-blue-100 text-blue-700" />;
        default:
            return <Badge text={status} color="gray" />;
    }
};

export const OrdersView: React.FC = () => {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  const [activeTab, setActiveTab] = useState<OrderStatus | 'All Orders'>('All Orders');
  const [searchTerm, setSearchTerm] = useState('Jakarta');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All Category');

  useEffect(() => {
      const loadOrders = async () => {
          try {
              setLoading(true);
              const fetchedOrders = await api.fetchOrders({
                  status: activeTab === 'All Orders' ? undefined : activeTab,
                  category: selectedCategory === 'All Category' ? undefined : selectedCategory,
                  search: searchTerm || undefined,
              });
              setOrders(fetchedOrders);
              setError(null);
          } catch (err) {
              setError('Failed to load orders.');
              console.error(err);
          } finally {
              setLoading(false);
          }
      };
      loadOrders();
  // NOTE: This is a simplified fetch-on-filter-change. For production, you might want to debounce search input.
  }, [activeTab, selectedCategory, searchTerm]);
  

  const AddressCell: React.FC<{order: Order}> = ({ order }) => {
    if (!searchTerm) {
        return <>{`${order.address.country}, ${order.address.city}, ${order.address.details}`}</>;
    }
    const parts = `${order.address.country}, ${order.address.city}, ${order.address.details}`.split(new RegExp(`(${searchTerm})`, 'gi'));
    return (
        <span>
            {parts.map((part, i) =>
                part.toLowerCase() === searchTerm.toLowerCase() ? (
                    <span key={i} className="text-primary font-semibold">{part}</span>
                ) : (
                    part
                )
            )}
        </span>
    );
  };
  
  const renderContent = () => {
    if (loading) return <LoadingSpinner />;
    if (error) return <div className="text-center py-12 text-red-500">{error}</div>;
    if (!orders || orders.length === 0) {
        return <div className="text-center py-12 text-slate-500 dark:text-slate-400"><p>No orders found.</p></div>;
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                <thead className="bg-slate-50 dark:bg-slate-700/50">
                    <tr>
                        <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-200 sm:pl-6">ORDER ID</th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-200">CUSTOMER</th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-200">ADDRESS</th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-200 flex items-center space-x-2">
                           <span>PRODUCT</span>
                           <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value as Category)} className="bg-transparent text-xs font-medium border-none focus:ring-0 p-0">
                               {categories.map(c => <option key={c}>{c}</option>)}
                           </select>
                        </th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-200">DATE</th>
                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-200">STATUS</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-800">
                    {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group">
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-900 dark:text-slate-200 sm:pl-6">{order.id}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm">
                                <div className="flex items-center">
                                    <div className="h-10 w-10 flex-shrink-0">
                                        <img className="h-10 w-10 rounded-full" src={order.customer.avatarUrl} alt="" />
                                    </div>
                                    <div className="ml-4">
                                        <div className="font-medium text-slate-900 dark:text-slate-200">{order.customer.name}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 dark:text-slate-400">
                                <AddressCell order={order} />
                            </td>
                             <td className="whitespace-nowrap px-3 py-4 text-sm">
                                 <div className="font-medium text-slate-900 dark:text-slate-200">{order.product.name}</div>
                                 <div className="text-slate-500 dark:text-slate-400">{order.product.description}</div>
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{new Date(order.date).toLocaleDateString('en-GB')}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{getStatusBadge(order.status)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
  };


  return (
    <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-lg">
        {/* Tabs */}
        <div className="border-b border-slate-200 dark:border-slate-700">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                {statusTabs.map((tab) => (
                <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={`${
                    tab.name === activeTab
                        ? 'border-primary text-primary'
                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-200'
                    } whitespace-nowrap flex py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
                >
                    {tab.name}
                    <span
                        className={`${
                        tab.name === activeTab
                            ? 'bg-primary text-white'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                        } hidden ml-3 py-0.5 px-2.5 rounded-full text-xs font-medium md:inline-block`}
                    >
                        {tab.count}
                    </span>
                </button>
                ))}
            </nav>
        </div>
        
        {/* Search and Actions */}
        <div className="py-6 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-80">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icon name="search" className="h-5 w-5 text-slate-400" />
                </div>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="block w-full pl-10 pr-10 py-2 border border-slate-300 dark:border-slate-600 rounded-md leading-5 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:placeholder-slate-500 focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
                    placeholder="Search orders..."
                />
                {searchTerm && (
                    <button onClick={() => setSearchTerm('')} className="absolute inset-y-0 right-0 pr-3 flex items-center">
                         <Icon name="x-mark" className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                    </button>
                )}
            </div>
            <div className="flex items-center space-x-3">
                 <div className="flex items-center bg-slate-100 dark:bg-slate-700 rounded-md">
                     <button className="p-2 text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-600 rounded-md shadow"><Icon name="list" className="w-5 h-5"/></button>
                     <button className="p-2 text-slate-500 dark:text-slate-400"><Icon name="grid" className="w-5 h-5"/></button>
                 </div>
                 <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md hover:bg-slate-50 dark:hover:bg-slate-600">
                    <Icon name="filter" className="w-4 h-4" />
                    <span>Filter</span>
                 </button>
                 <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md hover:bg-slate-50 dark:hover:bg-slate-600">
                    <Icon name="export" className="w-4 h-4" />
                    <span>Export</span>
                 </button>
            </div>
        </div>

        {/* Table */}
        {renderContent()}
    </div>
  );
};

// As per instruction, this component replaces CustomersView but acts as OrdersView.
// So we export it as default to match original file structure.
export default OrdersView;