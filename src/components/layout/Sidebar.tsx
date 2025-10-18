// src/components/layout/Sidebar.tsx

import React from 'react';
import { Icon } from '../shared/Icon';
import { View } from '../../types'; // CORRECTED PATH: ../../types (assuming src/types.ts)

interface SidebarProps {
  currentActiveView: View;
  onViewChange: (view: View) => void;
  // ... any other props your Sidebar needs
}

const Sidebar: React.FC<SidebarProps> = ({ currentActiveView, onViewChange }) => {
  const sidebarItems: View[] = [
    'Dashboard',
    'Leads',
    'Pipeline',
    'Ranks', // Assuming 'Ranks' is a valid View
    'Activities',
    'Support',
    'Settings',
    'Devices',
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>App Name</h2>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {sidebarItems.map((viewItem) => (
            <li
              key={viewItem}
              className={currentActiveView === viewItem ? 'active' : ''}
              onClick={() => onViewChange(viewItem)}
            >
              <Icon name={viewItem.toLowerCase()} />
              <span>{viewItem}</span>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        {/* ... */}
      </div>
    </div>
  );
};

export default Sidebar;