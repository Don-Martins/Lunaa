import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageCircle, Plus } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

const Contact: React.FC = () => {
  return (
    <div className="flex flex-col">
       {/* Header */}
       <section className="pt-40 pb-20 px-6 md:px-12 bg-white max-w-7xl mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-gray-100 pb-16">
             <div className="space-y-4">
               <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400">Inquiries</span>
               <h1 className="text-5xl md:text-7xl font-serif tracking-tight">How may we <br /> <span className="italic">assist you?</span></h1>
             </div>
             <p className="text-gray-500 text-sm max-w-xs uppercase tracking-widest leading-loose font-medium">
               Our client service team is here to help with sizing, styling, and order inquiries.
             </p>
          </div>
       </section>

       {/* Contact Information & Form */}
       <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
             {/* Left: Info */}
             <div className="space-y-20">
                <div className="space-y-12">
                   <div className="flex gap-8 group">
                      <div className="w-12 h-12 bg-lunaa-beige flex items-center justify-center shrink-0 transition-colors group-hover:bg-lunaa-dark group-hover:text-white">
                         <Mail size={20} />
                      </div>
                      <div className="space-y-2">
                         <h3 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Us</h3>
                         <p className="text-lg font-serif italic">concierge@lunaa.store</p>
                      </div>
                   </div>

                   <div className="flex gap-8 group">
                      <div className="w-12 h-12 bg-lunaa-beige flex items-center justify-center shrink-0 transition-colors group-hover:bg-lunaa-dark group-hover:text-white">
                         <Phone size={20} />
                      </div>
                      <div className="space-y-2">
                         <h3 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Call Us</h3>
                         <p className="text-lg font-serif italic">+44 (0) 20 7123 4567</p>
                      </div>
                   </div>

                   <div className="flex gap-8 group">
                      <div className="w-12 h-12 bg-lunaa-beige flex items-center justify-center shrink-0 transition-colors group-hover:bg-lunaa-dark group-hover:text-white">
                         <MapPin size={20} />
                      </div>
                      <div className="space-y-2">
                         <h3 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Flagship Studio</h3>
                         <p className="text-lg font-serif italic">24 Savile Row, Mayfair, London</p>
                      </div>
                   </div>
                </div>

                <div className="p-12 bg-lunaa-beige space-y-6">
                   <MessageCircle size={32} className="text-lunaa-gold" />
                   <h3 className="text-xl font-serif italic">Live Chat</h3>
                   <p className="text-sm text-gray-500 leading-relaxed font-light">
                     Available Monday through Friday, 9am to 6pm GMT. Average response time is under 5 minutes.
                   </p>
                   <button className="text-[10px] uppercase tracking-widest font-bold border-b border-lunaa-dark">Start Chatting</button>
                </div>
             </div>

             {/* Right: Form */}
             <div>
                <form className="space-y-8 bg-white p-8 md:p-12 border border-gray-100 shadow-sm">
                   <Input label="Your Name" placeholder="Jane Doe" required />
                   <Input label="Email Address" type="email" placeholder="jane@example.com" required />
                   <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-semibold text-gray-500">Subject</label>
                      <select className="w-full px-4 py-3 bg-lunaa-beige border-none outline-none text-sm appearance-none cursor-pointer focus:ring-1 focus:ring-lunaa-dark">
                         <option>General Inquiry</option>
                         <option>Order Status</option>
                         <option>Returns & Exchanges</option>
                         <option>Sizing Assistance</option>
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-semibold text-gray-500">Message</label>
                      <textarea 
                        className="w-full px-4 py-4 bg-lunaa-beige border-none min-h-[150px] outline-none text-sm resize-none focus:ring-1 focus:ring-lunaa-dark" 
                        placeholder="How can we help?"
                        required
                      />
                   </div>
                   <Button size="full" className="rounded-none">Send Inquiry</Button>
                </form>
             </div>
          </div>
       </section>

       {/* FAQ Placeholder */}
       <section className="py-24 px-6 md:px-12 bg-lunaa-beige">
          <div className="max-w-4xl mx-auto space-y-16">
             <div className="text-center">
                <h2 className="text-4xl font-serif italic">Frequently Asked</h2>
             </div>
             
             <div className="space-y-4">
                {[
                  { q: "What is your return policy?", a: "We offer a 14-day return window for all items. Garments must be in original condition with all tags attached." },
                  { q: "Do you ship internationally?", a: "Yes, we ship to over 50 countries worldwide. Shipping costs are calculated at checkout." },
                  { q: "How can I track my order?", a: "Once your order has shipped, you will receive an email with a tracking number and a link to follow the journey." },
                  { q: "What materials do you use?", a: "We prioritize organic fibers, including silk, cotton, wool, and linen, sourced from ethical suppliers." }
                ].map((item, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    key={i} 
                    className="bg-white p-8 group cursor-pointer"
                  >
                     <div className="flex justify-between items-center">
                        <h4 className="text-sm font-bold uppercase tracking-widest">{item.q}</h4>
                        <div className="w-6 h-6 rounded-full bg-lunaa-beige flex items-center justify-center transition-colors group-hover:bg-lunaa-dark group-hover:text-white">
                        <Plus size={12} />
                        </div>
                     </div>
                     <div className="mt-4 text-sm text-gray-500 font-light leading-relaxed">
                        {item.a}
                     </div>
                  </motion.div>
                ))}
             </div>
          </div>
       </section>
    </div>
  );
};

export default Contact;
