import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { cn, formatCurrency } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Plus, Minus, ArrowLeft, Heart, Share2 } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { motion } from 'motion/react';
import { ProductGallery } from '../components/product/ProductGallery';
import { ProductGrid } from '../components/product/ProductGrid';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [mainImage, setMainImage] = useState('');

  const product = products.find(p => p.id === id);

  useEffect(() => {
    if (product) {
      setMainImage(product.images[0]);
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
    }
    window.scrollTo(0, 0);
  }, [product, id]);

  if (!product) {
    return (
      <div className="pt-40 pb-20 px-6 text-center">
        <h1 className="text-4xl font-serif">Product Not Found</h1>
        <Button variant="outline" className="mt-8" onClick={() => navigate('/shop')}>
          Back to Shop
        </Button>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Breadcrumb / Back */}
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-lunaa-dark mb-12"
      >
        <ArrowLeft size={14} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
        {/* Gallery */}
        <ProductGallery images={product.images} />

        {/* Info */}
        <div className="flex flex-col gap-10">
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-serif tracking-tight">{product.name}</h1>
            <p className="text-2xl font-light">{formatCurrency(product.price)}</p>
          </div>

          <p className="text-gray-500 leading-relaxed max-w-md">
            {product.description}
          </p>

          <div className="space-y-8">
            {/* Color Selector */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-widest font-bold">Color: <span className="text-gray-400">{selectedColor}</span></h3>
              <div className="flex gap-4">
                {product.colors.map(color => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "w-8 h-8 rounded-full border border-gray-200 transition-all",
                      selectedColor === color ? "ring-2 ring-lunaa-dark ring-offset-2" : "hover:border-lunaa-dark"
                    )}
                    style={{ backgroundColor: color.toLowerCase().replace(' ', '') }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                 <h3 className="text-[10px] uppercase tracking-widest font-bold">Size</h3>
                 <button className="text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-lunaa-dark underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "min-w-[3rem] h-12 flex items-center justify-center border text-[11px] uppercase font-bold tracking-widest transition-all",
                      selectedSize === size ? "bg-lunaa-dark text-white border-lunaa-dark" : "border-gray-200 hover:border-lunaa-dark"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border border-gray-200 h-14">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-6 hover:bg-gray-50 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-bold text-sm">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-6 hover:bg-gray-50 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <Button 
                onClick={() => addToCart(product, quantity)}
                size="full" 
                className="h-14 rounded-none"
              >
                Add to Bag
              </Button>
            </div>

            <div className="flex gap-8 border-y border-gray-100 py-6">
              <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold hover:text-lunaa-gold transition-colors">
                <Heart size={16} /> Wishlist
              </button>
              <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold hover:text-lunaa-gold transition-colors">
                <Share2 size={16} /> Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-32">
         <div className="flex gap-12 border-b border-gray-100 mb-8">
           {['description', 'details', 'shipping'].map((tab) => (
             <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "pb-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all relative",
                activeTab === tab ? "text-lunaa-dark" : "text-gray-400"
              )}
             >
               {tab}
               {activeTab === tab && (
                 <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-[1px] bg-lunaa-dark" />
               )}
             </button>
           ))}
         </div>
         
         <div className="max-w-3xl text-gray-500 leading-loose text-sm">
           {activeTab === 'description' && (
             <p>Our {product.name} represents the pinnacle of minimal luxury. Every stitch and seam has been considered to provide a garment that not only looks exceptional but feels comfortable and premium against the skin. We source only the highest grade materials to ensure longevity and sustainability.</p>
           )}
           {activeTab === 'details' && (
             <ul className="list-disc pl-5 space-y-2">
               <li>100% Premium Material Construction</li>
               <li>Sustainably sourced and ethically manufactured</li>
               <li>Relaxed, modern fit</li>
               <li>Mother of pearl detailing</li>
               <li>Imported from Italy</li>
             </ul>
           )}
           {activeTab === 'shipping' && (
             <p>Complimentary standard shipping on all orders over $200. We offer a 14-day return window for all unworn garments. Express worldwide shipping available at checkout.</p>
           )}
         </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-12">
          <h2 className="text-3xl font-serif italic">Complete the Look</h2>
          <ProductGrid products={relatedProducts} className="xl:grid-cols-4" />
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
