
import React from 'react';
import { CATEGORIES } from '../constants';

const CategoryGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-3 gap-3">
      {CATEGORIES.map((cat) => (
        <button key={cat.id} className="flex flex-col items-center bg-white p-4 rounded-3xl transition-transform active:scale-95 material-shadow">
          <div className={`${cat.color} p-3 rounded-2xl mb-2`}>
            {React.cloneElement(cat.icon as React.ReactElement, { size: 24 })}
          </div>
          <span className="text-xs font-semibold text-gray-700">{cat.name}</span>
          <span className="text-[10px] text-gray-400 mt-1">125 files</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryGrid;
