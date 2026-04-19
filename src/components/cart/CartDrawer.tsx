import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../lib/utils';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';

import { CartItem } from './CartItem';

export const CartDrawer: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[110] shadow-2xl flex flex-col"
          >
            <div className="p-6 md:p-8 flex items-center justify-between border-bottom border-gray-100">
              <h2 className="text-xl font-serif font-bold tracking-widest uppercase flex items-center gap-3">
                <ShoppingBag size={20} />
                Your Cart
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close cart"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 md:px-8 py-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-6">
                  <div className="w-20 h-20 bg-lunaa-beige rounded-full flex items-center justify-center text-gray-400">
                    <ShoppingBag size={32} />
                  </div>
                  <div className="space-y-2">
                    <p className="font-serif text-xl">Your cart is empty</p>
                    <p className="text-sm text-gray-500 max-w-[200px]">Looks like you haven't added anything to your cart yet.</p>
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/shop');
                    }}
                  >
                    Start Shopping
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <CartItem 
                      key={item.id} 
                      item={item} 
                      onUpdateQuantity={updateQuantity} 
                      onRemove={removeFromCart} 
                    />
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 md:p-8 bg-lunaa-beige/50 border-t border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs uppercase tracking-[0.2em] font-bold text-gray-500">Subtotal</span>
                  <span className="text-xl font-serif font-bold">{formatCurrency(totalPrice)}</span>
                </div>
                <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest mb-6">
                  Taxes and shipping calculated at checkout
                </p>
                <Button 
                  size="full" 
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/checkout');
                  }}
                >
                  Checkout Now
                </Button>
                <button 
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/cart');
                  }}
                  className="w-full text-center text-[10px] uppercase tracking-widest font-bold mt-4 hover:underline"
                >
                  View full cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
