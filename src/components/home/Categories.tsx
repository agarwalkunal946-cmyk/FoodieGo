import { motion } from 'motion/react';
import { CATEGORIES } from '../../constants';
import { Link } from 'react-router-dom';

export default function Categories() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-xs font-black uppercase tracking-[0.3em] text-brand-primary mb-4 block"
            >
              Curated Collections
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-black tracking-tight"
            >
              What's on your <span className="text-brand-primary italic">Plate</span> today?
            </motion.h2>
          </div>
          <Link to="/categories" className="btn-secondary group">
            All Categories <span className="inline-block transition-transform group-hover:translate-x-2">→</span>
          </Link>
        </div>

        <div className="flex overflow-x-auto pb-8 gap-6 no-scrollbar snap-x scroll-smooth">
          {CATEGORIES.map((cat, i) => (
            <motion.div 
              key={cat.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -10 }}
              className="min-w-[140px] flex-shrink-0 snap-center"
            >
              <Link to={`/menu?category=${cat.name}`} className="block">
                <div className="bg-brand-cream rounded-[2.5rem] p-8 flex flex-col items-center gap-6 border-2 border-transparent hover:border-brand-primary transition-all group shadow-sm hover:shadow-2xl hover:shadow-brand-primary/10">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-4xl shadow-md group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <span className="font-black text-brand-dark tracking-tight">{cat.name}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
