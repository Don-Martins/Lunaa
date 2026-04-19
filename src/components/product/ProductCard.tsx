import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Product } from '../../data/products';
import { formatCurrency } from '../../lib/utils';
import { useCart } from '../../context/CartContext';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative overflow-hidden aspect-[3/4] bg-lunaa-beige mb-4">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </Link>
        
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
            New
          </span>
        )}
        
        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 active:scale-90"
        >
          <Plus size={18} />
        </button>
      </div>
      
      <div className="flex flex-col gap-1">
        <Link to={`/product/${product.id}`} className="hover:underline">
          <h3 className="text-sm font-medium tracking-tight uppercase">{product.name}</h3>
        </Link>
        <p className="text-gray-500 text-sm">{formatCurrency(product.price)}</p>
      </div>
    </motion.div>
  );
};
