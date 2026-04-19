import React from 'react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

import { CartItem } from '../components/cart/CartItem';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-32 px-6 flex flex-col items-center justify-center text-center gap-8">
        <div className="w-24 h-24 bg-lunaa-beige rounded-full flex items-center justify-center text-gray-400">
          <ShoppingBag size={40} />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-serif">Your cart is feeling lonely</h1>
          <p className="text-gray-400 uppercase tracking-widest text-xs">Fill it with pieces that stand the test of time.</p>
        </div>
        <Link to="/shop">
          <Button variant="primary" size="lg">Explore Collection</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col gap-12">
        <div className="space-y-4">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400">Your Selection</span>
          <h1 className="text-5xl md:text-6xl font-serif">Shopping Bag ({totalItems})</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Cart Table */}
          <div className="lg:col-span-2 space-y-8">
             {/* Header */}
             <div className="hidden sm:grid grid-cols-4 pb-6 border-b border-gray-100 text-[10px] uppercase tracking-widest font-bold text-gray-400">
               <div className="col-span-2">Product</div>
               <div className="text-center">Quantity</div>
               <div className="text-right">Total</div>
             </div>

             {cart.map((item) => (
               <motion.div 
                layout
                key={item.id} 
                className="py-4 border-b border-gray-100 group"
               >
                 <CartItem 
                  item={item} 
                  onUpdateQuantity={updateQuantity} 
                  onRemove={removeFromCart} 
                />
               </motion.div>
             ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
             <div className="bg-lunaa-beige p-8 sticky top-32 space-y-8">
                <h2 className="text-2xl font-serif border-b border-gray-200 pb-6 uppercase tracking-widest">Order Summary</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">Subtotal</span>
                    <span className="font-bold">{formatCurrency(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">Shipping</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 italic">Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">Tax</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 italic">Calculated at checkout</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="flex justify-between items-center mb-8">
                     <span className="font-serif text-xl font-bold uppercase tracking-widest">Total</span>
                     <span className="text-2xl font-serif font-bold">{formatCurrency(totalPrice)}</span>
                  </div>
                  
                  <Button size="full" className="h-14" onClick={() => navigate('/checkout')}>
                    Checkout Securely
                  </Button>
                  
                  <Link to="/shop" className="flex items-center justify-center gap-2 mt-6 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-lunaa-dark transition-colors">
                    Continue Shopping <ArrowRight size={14} />
                  </Link>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
