import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { cn, formatCurrency } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Checkout: React.FC = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(s => s + 1);
    } else {
      setIsSuccess(true);
      setTimeout(() => {
        clearCart();
        navigate('/');
      }, 5000);
    }
  };

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="pt-40 pb-32 px-6 text-center">
        <h1 className="text-3xl font-serif mb-8">Your cart is empty</h1>
        <Link to="/shop"><Button variant="primary">Shop Collection</Button></Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <AnimatePresence>
        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center py-20 gap-8"
          >
            <CheckCircle2 size={80} className="text-lunaa-gold" />
            <div className="space-y-4">
              <h1 className="text-5xl font-serif">Thank you for your order</h1>
              <p className="text-gray-500 uppercase tracking-widest text-sm">A confirmation email has been sent. Order #59302</p>
            </div>
            <p className="text-gray-400 text-xs mt-12 italic">Redirecting you to the home page in a few moments...</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Form */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-12">
                 <span className={cn(step === 1 ? "text-lunaa-dark" : "")}>01 Shipping</span>
                 <ChevronRight size={14} />
                 <span className={cn(step === 2 ? "text-lunaa-dark" : "")}>02 delivery</span>
                 <ChevronRight size={14} />
                 <span className={cn(step === 3 ? "text-lunaa-dark" : "")}>03 Payment</span>
              </div>

              <form onSubmit={handleNext} className="space-y-12">
                {step === 1 && (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-10"
                  >
                    <h2 className="text-3xl font-serif">Shipping Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input label="First Name" placeholder="Jane" required />
                      <Input label="Last Name" placeholder="Doe" required />
                      <div className="md:col-span-2">
                        <Input label="Email Address" type="email" placeholder="jane@example.com" required />
                      </div>
                      <div className="md:col-span-2">
                         <Input label="Address" placeholder="123 Minimalist St" required />
                      </div>
                      <Input label="City" placeholder="Paris" required />
                      <Input label="Postal Code" placeholder="75001" required />
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-10"
                  >
                    <h2 className="text-3xl font-serif">Delivery Method</h2>
                    <div className="space-y-4">
                       {[
                         { id: 'standard', name: 'Standard Shipping', time: '3-5 Business Days', price: 'Free' },
                         { id: 'express', name: 'Express Shipping', time: '1-2 Business Days', price: '$25.00' }
                       ].map((method) => (
                         <label key={method.id} className="flex items-center justify-between p-6 bg-lunaa-beige border border-transparent hover:border-lunaa-dark transition-all cursor-pointer group">
                           <div className="flex items-center gap-4">
                              <input type="radio" name="delivery" defaultChecked={method.id === 'standard'} className="w-4 h-4 accent-lunaa-dark" />
                              <div className="space-y-1">
                                 <p className="text-sm font-bold uppercase tracking-widest">{method.name}</p>
                                 <p className="text-[10px] text-gray-500 uppercase tracking-widest">{method.time}</p>
                              </div>
                           </div>
                           <span className="text-sm font-bold">{method.price}</span>
                         </label>
                       ))}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-10"
                  >
                    <h2 className="text-3xl font-serif">Payment Method</h2>
                    <div className="grid grid-cols-1 gap-6">
                       <Input label="Cardholder Name" placeholder="JANE DOE" required />
                       <Input label="Card Number" placeholder="0000 0000 0000 0000" required />
                       <div className="grid grid-cols-2 gap-6">
                          <Input label="Expiry" placeholder="MM/YY" required />
                          <Input label="CVV" placeholder="123" required />
                       </div>
                    </div>
                  </motion.div>
                )}

                <div className="flex justify-between items-center pt-8 border-t border-gray-100">
                  {step > 1 && (
                    <button 
                      type="button"
                      onClick={() => setStep(s => s - 1)}
                      className="text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-lunaa-dark"
                    >
                      Back
                    </button>
                  )}
                  <Button type="submit" className="ml-auto min-w-[200px] h-14">
                    {step === 3 ? 'Complete Order' : 'Continue'}
                  </Button>
                </div>
              </form>
            </div>

            {/* Sidebar Summary */}
            <div className="lg:col-span-5">
               <div className="bg-lunaa-beige p-8 sticky top-32 space-y-10">
                  <h3 className="text-xl font-serif italic border-b border-gray-200 pb-6 uppercase tracking-widest">Your Order</h3>
                  
                  <div className="space-y-6 overflow-y-auto max-h-[40vh] pr-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-16 aspect-[3/4] bg-white overflow-hidden shrink-0">
                          <img src={item.images[0]} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-1 flex flex-col justify-between py-1">
                          <div className="space-y-1">
                             <p className="text-[10px] font-bold uppercase tracking-widest leading-none">{item.name}</p>
                             <p className="text-[10px] text-gray-400 uppercase tracking-tighter">Qty: {item.quantity}</p>
                          </div>
                          <p className="text-xs font-bold">{formatCurrency(item.price * item.quantity)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4 pt-6 border-t border-gray-200">
                      <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold">
                        <span className="text-gray-500">Subtotal</span>
                        <span>{formatCurrency(totalPrice)}</span>
                      </div>
                      <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold">
                        <span className="text-gray-500">Shipping</span>
                        <span className="text-lunaa-gold">Calculated</span>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                         <span className="font-serif text-lg font-bold">Total</span>
                         <span className="text-2xl font-serif font-bold">{formatCurrency(totalPrice)}</span>
                      </div>
                  </div>
               </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Checkout;
