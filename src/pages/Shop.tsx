import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { products } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, Filter, X } from 'lucide-react';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [sortBy, setSortBy] = useState('newest');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const categories = ['All', 'Tops', 'Bottoms', 'Outerwear', 'Knitwear', 'Dresses', 'Footwear'];

  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    if (categoryParam && categoryParam !== 'All') {
      result = result.filter(p => p.category === categoryParam);
    }
    
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }
    
    return result;
  }, [categoryParam, sortBy]);

  const setCategory = (category: string) => {
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col gap-8 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
             <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400">Collections</span>
             <h1 className="text-5xl md:text-6xl font-serif">{categoryParam || 'Shop All'}</h1>
          </div>
          <p className="text-gray-500 text-sm max-w-sm uppercase tracking-widest leading-loose">
            Exploration of form and fabric. Pieces that stand the test of time.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Mobile Filter Toggle */}
        <div className="md:hidden flex items-center justify-between border-y border-gray-100 py-4 mb-4">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold"
          >
            <Filter size={16} /> Filters
          </button>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold">
            Sort by: 
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none outline-none font-bold"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low-High</option>
              <option value="price-high">Price: High-Low</option>
            </select>
          </div>
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-48 shrink-0 space-y-12">
          <div className="space-y-6">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">Categories</h3>
            <ul className="space-y-4 text-[11px] uppercase tracking-widest text-gray-400 font-bold">
              {categories.map((cat) => (
                <li key={cat}>
                  <button 
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "hover:text-lunaa-dark transition-colors",
                      (categoryParam === cat || (!categoryParam && cat === 'All')) && "text-lunaa-dark"
                    )}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">Sort By</h3>
            <div className="relative group">
               <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-transparent border-b border-gray-100 py-2 text-[11px] uppercase tracking-widest font-bold outline-none appearance-none cursor-pointer group-hover:border-lunaa-dark transition-colors"
               >
                 <option value="newest">Newest First</option>
                 <option value="price-low">Price: Low to High</option>
                 <option value="price-high">Price: High to Low</option>
               </select>
               <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <>
              <ProductGrid products={filteredProducts} className="lg:grid-cols-3 xl:grid-cols-3" />
              
              {/* Load More Section */}
              <div className="mt-20 border-t border-gray-100 pt-10 flex flex-col items-center gap-6">
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
                  Showing {filteredProducts.length} of {filteredProducts.length} Products
                </p>
                <div className="w-full max-w-xs h-[1px] bg-gray-100 relative">
                   <div className="absolute top-0 left-0 w-full h-full bg-lunaa-dark" />
                </div>
                <Button variant="outline" className="opacity-50 cursor-not-allowed">
                  No More Products
                </Button>
              </div>
            </>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center">
              <p className="text-gray-400 uppercase tracking-widest text-xs">No products found in this category.</p>
              <button 
                onClick={() => setCategory('All')}
                className="mt-4 text-[10px] uppercase tracking-widest font-bold border-b border-lunaa-dark"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Sidebar */}
      <div className={cn(
        "fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] md:hidden transition-opacity duration-300",
        isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      )} onClick={() => setIsSidebarOpen(false)} />
      
      <div className={cn(
        "fixed top-0 left-0 h-full w-[80%] bg-white z-[110] md:hidden p-10 transition-transform duration-300",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex justify-between items-center mb-12">
           <h2 className="text-2xl font-serif">Filters</h2>
           <button onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
        </div>
        
        <div className="space-y-12">
            <div className="space-y-6">
              <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">Categories</h3>
              <ul className="space-y-5 text-sm uppercase tracking-widest font-bold">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button 
                      onClick={() => {
                        setCategory(cat);
                        setIsSidebarOpen(false);
                      }}
                      className={cn(
                        categoryParam === cat || (!categoryParam && cat === 'All') ? "text-lunaa-gold" : "text-gray-400"
                      )}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
