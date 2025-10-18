import React from 'react';
import { Icon } from '../shared/Icon';

interface HeaderProps {
  onMenuClick: () => void;
  title: string;
  userName: string;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, title, userName }) => {
  return (
    <header className="flex-shrink-0 flex items-center justify-between h-20 px-6 bg-white dark:bg-slate-800/50 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center">
        <button
          onClick={onMenuClick}
          className="md:hidden mr-4 text-slate-500 dark:text-slate-400 focus:outline-none"
          aria-label="Open sidebar"
        >
          <Icon name="menu" className="h-6 w-6" />
        </button>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white capitalize">
          {title.replace('-', ' ')}
        </h1>
      </div>
      <div className="flex items-center space-x-6">
        <button className="relative text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white">
          <Icon name="bell" className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        </button>
        <div className="flex items-center space-x-3">
           <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
              <Icon name="user-circle" className="h-8 w-8 text-slate-500 dark:text-slate-400" />
           </div>
          <div className="text-left hidden md:block">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{userName}</p>
          </div>
        </div>
      </div>
    </header>
  );
};