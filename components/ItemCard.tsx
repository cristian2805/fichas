
import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import { Item } from '../types';
import StatusBadge from './StatusBadge';

interface ItemCardProps {
  item: Item;
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  return (
    <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col h-full cursor-pointer">
      <div className="relative h-56 w-full bg-slate-50 overflow-hidden">
        <div 
          className="absolute inset-0 bg-contain bg-no-repeat bg-center transition-transform duration-700 group-hover:scale-105" 
          style={{ backgroundImage: `url("${item.imageUrl}")`, margin: '1rem' }}
        />
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-1.5 rounded-full bg-white/90 text-slate-700 backdrop-blur-sm hover:bg-white shadow-sm transition-all hover:scale-110">
            <MoreHorizontal className="size-4" />
          </button>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-1 gap-4">
        <div>
          <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors text-lg truncate">
            {item.name}
          </h3>
          <p className="text-sm text-slate-400 font-mono mt-0.5 tracking-tight">{item.sku}</p>
        </div>
        
        <div className="mt-auto flex items-center justify-between border-t border-slate-50 pt-3">
          <span className="text-[11px] text-slate-400 font-medium">Editado hace {item.lastEdited}</span>
          <StatusBadge status={item.status} />
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
