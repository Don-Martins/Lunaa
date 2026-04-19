import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';
import { Product } from '../../data/products';

interface CartItemData extends Product {
  quantity: number;
}

interface CartItemProps {
  item: CartItemData;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex gap-4 group py-4 border-b border-gray-50 last:border-none">
      <div className="w-24 aspect-[3/4] bg-lunaa-beige overflow-hidden shrink-0">
        <img 
          src={item.images[0]} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <div className="flex justify-between items-start">
            <h3 className="text-xs font-bold uppercase tracking-widest leading-tight pr-4">
              {item.name}
            </h3>
            <button 
              onClick={() => onRemove(item.id)}
              className="text-gray-400 hover:text-red-500 transition-colors p-1"
            >
              <Trash2 size={16} />
            </button>
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-tighter">
            {item.category}
          </p>
          <p className="text-sm font-medium mt-1">
            {formatCurrency(item.price)}
          </p>
        </div>
        
        <div className="flex items-center gap-3 mt-4">
          <div className="flex items-center border border-gray-200">
            <button 
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="p-1 px-2 hover:bg-gray-50 transition-colors"
            >
              <Minus size={12} />
            </button>
            <span className="text-xs font-medium w-8 text-center">{item.quantity}</span>
            <button 
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="p-1 px-2 hover:bg-gray-50 transition-colors"
            >
              <Plus size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
