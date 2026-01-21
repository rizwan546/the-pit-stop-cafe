
import React from 'react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

const MenuCard: React.FC<MenuCardProps> = ({ item, onAddToCart }) => {
  return (
    <div className="group relative bg-zinc-900 border border-zinc-800 p-6 rounded-lg transition-all hover:border-red-600 hover:translate-y-[-4px]">
      <div className="absolute top-0 right-0 w-16 h-16 racing-stripe opacity-10 group-hover:opacity-30 transition-opacity rounded-tr-lg"></div>
      
      <div className="flex justify-between items-start mb-2">
        <h3 className="racing-font text-2xl text-white tracking-wide">{item.name}</h3>
        <span className="racing-font text-xl text-red-600">PKR {item.price}</span>
      </div>
      
      <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
        {item.ingredients}
      </p>
      
      <div className="flex justify-between items-end">
        <div className="text-[10px] text-zinc-500 uppercase tracking-widest">
          {item.size || item.portion || 'Standard'} • {item.notes}
        </div>
        <button 
          onClick={() => onAddToCart(item)}
          className="bg-white text-black hover:bg-red-600 hover:text-white px-4 py-1 rounded-sm text-xs font-bold transition-all uppercase"
        >
          Add +
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
