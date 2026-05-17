import { motion } from 'motion/react';
import { CATEGORIES } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight, ChefHat, Flame, Coffee, Pizza, Beef, Leaf } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <div className="min-h-screen pt-44 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-24 text-center max-w-3xl mx-auto">
           <motion.span initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-brand-primary font-black uppercase tracking-[0.4em] text-[10px] block mb-6">Discovery Engine</motion.span>
           <h1 className="text-7xl font-display font-black tracking-tight mb-8 leading-none italic uppercase">Tastes for Every <br /><span className="text-brand-primary">Latitude.</span></h1>
           <p className="text-xl text-gray-500 font-medium italic">Our menu is categorized by intensity, origin, and artisanal craft. Choose your path below.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
           {CATEGORIES.map((cat, i) => (
             <motion.div 
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
             >
                <Link to={`/menu?category=${cat.name}`} className="block card-premium !p-12 overflow-hidden hover:!bg-brand-dark hover:text-white transition-all duration-700 min-h-[400px] flex flex-col justify-between">
                   {/* Background Icon */}
                   <div className="absolute -bottom-10 -right-10 text-[180px] opacity-10 font-black group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700 pointer-events-none">
                      {cat.icon}
                   </div>
                   
                   <div>
                      <div className="w-20 h-20 bg-brand-cream group-hover:bg-white/10 rounded-2xl flex items-center justify-center text-5xl mb-10 transition-colors">
                        {cat.icon}
                      </div>
                      <h3 className="text-4xl font-display font-black mb-6 uppercase italic tracking-tight">{cat.name}</h3>
                      <p className="text-gray-400 font-medium group-hover:text-white/60 mb-8 max-w-[200px]">Specially curated gourmet selection for the {cat.name} palate.</p>
                   </div>

                   <div className="flex items-center gap-4 font-black uppercase tracking-[0.2em] text-[10px] group-hover:text-brand-primary transition-colors translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-500">
                      View full collection <ArrowRight className="w-4 h-4" />
                   </div>
                </Link>
             </motion.div>
           ))}
        </div>

        <section className="mt-40 bg-brand-cream rounded-[4rem] p-12 md:p-24 relative overflow-hidden">
           <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                 <ChefHat className="w-16 h-16 text-brand-primary mb-10" />
                 <h2 className="text-5xl font-display font-black italic mb-8">Can't decide on a <span className="text-brand-primary">Palette?</span></h2>
                 <p className="text-gray-500 text-lg mb-12 font-medium leading-relaxed italic">Let our AI Concierge curate a customized multi-course meal based on your previous voyages and current mood.</p>
                 <button className="btn-primary">Summon Concierge</button>
              </div>
              <div className="relative">
                 <img src="https://images.unsplash.com/photo-1577214495585-78e734ca8a2d?auto=format&fit=crop&q=80&w=1200" className="rounded-[3rem] shadow-2xl h-[400px] w-full object-cover" alt="Chef Service" />
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
