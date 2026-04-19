import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-lunaa-beige pt-20 pb-10 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-serif font-bold tracking-widest">LUNAA</h2>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Exceptional quality, minimalist design. We create timeless essentials for the modern lifestyle.
            </p>
            <div className="flex gap-4">
              <Instagram size={18} className="text-gray-400 hover:text-lunaa-dark transition-colors cursor-pointer" />
              <Twitter size={18} className="text-gray-400 hover:text-lunaa-dark transition-colors cursor-pointer" />
              <Facebook size={18} className="text-gray-400 hover:text-lunaa-dark transition-colors cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-6">Shop</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-500 uppercase tracking-widest text-[10px]">
              <li><Link to="/shop" className="hover:text-lunaa-dark transition-colors">All Collections</Link></li>
              <li><Link to="/shop?category=Tops" className="hover:text-lunaa-dark transition-colors">Tops</Link></li>
              <li><Link to="/shop?category=Bottoms" className="hover:text-lunaa-dark transition-colors">Bottoms</Link></li>
              <li><Link to="/shop?category=Outerwear" className="hover:text-lunaa-dark transition-colors">Outerwear</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-6">Help</h4>
            <ul className="flex flex-col gap-3 text-sm text-gray-500 uppercase tracking-widest text-[10px]">
              <li><Link to="/contact" className="hover:text-lunaa-dark transition-colors">Shipping Info</Link></li>
              <li><Link to="/contact" className="hover:text-lunaa-dark transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/contact" className="hover:text-lunaa-dark transition-colors">Contact Us</Link></li>
              <li><Link to="/contact" className="hover:text-lunaa-dark transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-6">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-6">Sign up for exclusive updates and offers.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-white border-none py-3 px-4 text-[10px] uppercase tracking-widest w-full focus:ring-1 focus:ring-lunaa-dark outline-none"
              />
              <button className="bg-lunaa-dark text-white px-5 uppercase text-[10px] tracking-widest font-bold hover:bg-black transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>


      </div>
    </footer>
  );
};
