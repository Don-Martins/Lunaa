import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface ProductGalleryProps {
  images: string[];
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images }) => {
  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div className="flex flex-col md:flex-row gap-4">
      {/* Thumbnails */}
      <div className="order-2 md:order-1 flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto no-scrollbar">
        {images.map((img, i) => (
          <button 
            key={i}
            onClick={() => setMainImage(img)}
            className={cn(
              "w-20 aspect-[3/4] bg-lunaa-beige shrink-0 transition-all duration-300 relative overflow-hidden",
              mainImage === img ? "ring-1 ring-lunaa-dark" : "opacity-60 hover:opacity-100"
            )}
          >
            <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </button>
        ))}
      </div>
      
      {/* Main Image */}
      <div className="order-1 md:order-2 flex-grow aspect-[3/4] bg-lunaa-beige overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img 
            key={mainImage}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            src={mainImage} 
            alt="Product view" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
      </div>
    </div>
  );
};
