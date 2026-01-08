
import React from 'react';
import { formatSize } from '../utils/formatters';

const StorageWidget: React.FC = () => {
  const used = 48.5 * 1024 * 1024 * 1024; // 48.5 GB
  const total = 128 * 1024 * 1024 * 1024; // 128 GB
  const percentage = Math.round((used / total) * 100);

  return (
    <div className="bg-white rounded-3xl p-5 material-shadow">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Internal Storage</h3>
          <p className="text-2xl font-bold text-gray-800">{percentage}% <span className="text-sm font-normal text-gray-500">Used</span></p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">Free Space</p>
          <p className="text-sm font-semibold text-blue-600">{formatSize(total - used)}</p>
        </div>
      </div>
      
      <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mb-2">
        <div 
          className="bg-blue-600 h-full rounded-full transition-all duration-1000" 
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      <div className="flex justify-between text-[11px] text-gray-400">
        <span>{formatSize(used)}</span>
        <span>{formatSize(total)}</span>
      </div>
    </div>
  );
};

export default StorageWidget;
