import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { Button } from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] md:h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Fashion Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white text-xs md:text-sm uppercase tracking-[0.4em] font-semibold mb-6"
          >
            New Collection 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-white text-5xl md:text-8xl font-serif font-light mb-10 tracking-tight"
          >
            The Art of <br /> <span className="italic">Minimalism</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/shop">
              <Button variant="secondary" size="lg" className="rounded-none">
                Discover More
              </Button>
            </Link>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/60"
        >
          <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 48] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-4 bg-white"
            />
          </div>
        </motion.div>
      </section>

      {/* Brand Ethos */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-3xl md:text-4xl font-serif mb-8 leading-snug"
          >
            "We believe in clothing as an extension of one's identity. Simple, high-quality, and timeless."
          </motion.h2>
          <Link to="/about" className="text-xs uppercase tracking-[0.2em] font-bold border-b border-lunaa-dark pb-1 hover:opacity-70 transition-opacity">
            Our Story
          </Link>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 px-6 md:px-12 bg-lunaa-beige">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">Essentials</span>
              <h2 className="text-4xl font-serif italic">Featured Selection</h2>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold hover:gap-4 transition-all duration-300">
              Show All <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Link to="/shop" className="md:hidden flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest font-bold mt-12">
            Show All <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-lunaa-gold">Summer 2026</span>
            <h2 className="text-5xl md:text-6xl font-serif leading-tight">Effortless Elegance <br /> for Every Day</h2>
            <p className="text-gray-500 max-w-md leading-relaxed">
              Discover our latest collection of premium linen and silk essentials. Designed for those who appreciate the smaller details and the feeling of luxury.
            </p>
            <Link to="/shop">
              <Button variant="outline" size="lg">Shop Summer Edition</Button>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="aspect-[4/5] bg-lunaa-beige overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1539109132332-629ee06d67bf?q=80&w=1000&auto=format&fit=crop" 
                  alt="Promo banner" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
             </div>
             <div className="absolute -bottom-10 -left-10 hidden md:block w-64 aspect-[3/4] border-8 border-white overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=600&auto=format&fit=crop" 
                  alt="Inner promo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
             </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 md:px-12 bg-lunaa-beige">
        <div className="max-w-7xl mx-auto text-center">
           <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 mb-8 block">Voice of Lunaa</span>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                "The quality of the silk shirt exceeded my expectations. It's now my wardrobe staple.",
                "Minimalism at its finest. Every piece feels intentional and beautifully crafted.",
                "Customer service was exceptional, and the packaging was as premium as the clothes."
              ].map((text, i) => (
                <div key={i} className="space-y-4">
                  <p className="font-serif italic text-xl">"{text}"</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold">— Customer Review</p>
                </div>
              ))}
           </div>
        </div>
      </section>
      
      {/* Newsletter */}
      <section className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-serif">Stay in the Loop</h2>
          <p className="text-gray-500 uppercase tracking-widest text-xs">Be the first to know about new collection drops and private sales.</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
             <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="bg-lunaa-beige border-none py-4 px-6 text-[10px] uppercase tracking-widest w-full outline-none focus:ring-1 focus:ring-lunaa-dark"
             />
             <Button className="rounded-none">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
