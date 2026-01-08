
import React from 'react';
import { Home, Folder, BarChart2, LayoutGrid, Shield } from 'lucide-react';
import { AppTab } from '../types';

interface BottomNavProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: AppTab.HOME, icon: <Home size={22} />, label: 'Home' },
    { id: AppTab.FILES, icon: <Folder size={22} />, label: 'Files' },
    { id: AppTab.ANALYSIS, icon: <BarChart2 size={22} />, label: 'Stats' },
    { id: AppTab.APPS, icon: <LayoutGrid size={22} />, label: 'Apps' },
    { id: AppTab.VAULT, icon: <Shield size={22} />, label: 'Vault' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center px-2 py-2 pb-6 z-50">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center flex-1 transition-all duration-200"
          >
            <div className={`p-1 px-5 rounded-full mb-1 transition-colors ${
              isActive ? 'bg-blue-100 text-blue-700' : 'text-gray-500'
            }`}>
              {tab.icon}
            </div>
            <span className={`text-[10px] font-medium ${
              isActive ? 'text-blue-700' : 'text-gray-500'
            }`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;
