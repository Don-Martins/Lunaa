import React from 'react';
import { motion } from 'motion/react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[60vh] w-full flex items-center justify-center pt-20">
         <div className="absolute inset-0 z-0">
           <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop" 
            alt="Atelier" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 bg-black/40" />
         </div>
         <div className="relative z-10 text-center px-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white text-5xl md:text-7xl font-serif italic mb-6 shadow-sm"
            >
              The Lunaa Ethos
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-white/80 uppercase tracking-[0.4em] text-xs font-bold"
            >
              Established 2026 — Built to Last
            </motion.p>
         </div>
      </section>

      {/* Story */}
      <section className="py-32 px-6 md:px-12 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
             <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-lunaa-gold">The Beginning</span>
             <h2 className="text-4xl md:text-5xl font-serif leading-tight">Crafting the Future of <br /> Timeless Essentials</h2>
             <p className="text-gray-500 leading-relaxed">
               Lunaa was born out of a desire for simplicity in a world of fast fashion. We observed that true luxury isn't about excess—it's about the perfect balance of form, function, and fabric. 
             </p>
             <p className="text-gray-500 leading-relaxed">
               Each piece in our collection is the result of months of design iteration and material testing. We partner with small, heritage mills in Italy and Japan that share our commitment to craftsmanship and worker welfare.
             </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="aspect-[4/5] bg-lunaa-beige overflow-hidden">
                <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000&auto=format&fit=crop" alt="Craftsmanship" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
             </div>
             <div className="absolute top-1/2 -right-12 hidden md:block w-72 aspect-square border-8 border-white bg-lunaa-beige translate-y-[-50%] shadow-xl">
                <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=600&auto=format&fit=crop" alt="Fabric" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
             </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy (Bento Grid) */}
      <section className="py-32 px-6 md:px-12 bg-lunaa-beige">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-20">
             <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">Our Pillars</span>
             <h2 className="text-4xl font-serif italic">What Defines Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { title: "Sustainably Sourced", desc: "We use 100% organic fibers and recycled materials where possible, ensuring our footprint is as light as our fabrics." },
               { title: "Artisan Craft", desc: "Every garment is finished by hand in small batches to maintain a level of quality that industrial production cannot match." },
               { title: "Radical Transparency", desc: "We share our supply chain and pricing markup honestly, so you know exactly what you're investing in." }
             ].map((pillar, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  key={i} 
                  className="bg-white p-12 space-y-6 flex flex-col items-center text-center"
                >
                  <h3 className="text-lg font-serif italic uppercase tracking-widest">{pillar.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-light">{pillar.desc}</p>
                </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Image Showcase */}
      <section className="py-12 flex gap-4 overflow-x-hidden">
         {[
           "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?q=80&w=600&auto=format&fit=crop",
           "https://images.unsplash.com/photo-1549439602-43bbcb6d583d?q=80&w=600&auto=format&fit=crop",
           "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=600&auto=format&fit=crop",
           "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=600&auto=format&fit=crop"
         ].map((img, i) => (
           <div key={i} className="min-w-[300px] md:min-w-[400px] aspect-[3/4] overflow-hidden">
             <img src={img} alt="Showcase" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
           </div>
         ))}
      </section>

      {/* Team Invitation */}
      <section className="py-32 px-6 md:px-12 bg-white text-center">
        <div className="max-w-2xl mx-auto space-y-8">
           <h2 className="text-4xl font-serif italic">Join the Movement</h2>
           <p className="text-gray-500 text-sm leading-relaxed">
             We are always looking for creative souls who share our vision of a more intentional world. If you believe luxury should be sustainable and quiet, we'd love to hear from you.
           </p>
           <button className="text-[10px] uppercase tracking-[0.4em] font-bold border-b-2 border-lunaa-dark pb-2 hover:opacity-70 transition-opacity">
              Explore Careers
           </button>
        </div>
      </section>
    </div>
  );
};

export default About;
