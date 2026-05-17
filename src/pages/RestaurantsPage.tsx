import { motion } from 'motion/react';
import { RESTAURANTS } from '../constants';
import { Star, MapPin, Clock, ArrowRight, ShieldCheck, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RestaurantsPage() {
  return (
    <div className="min-h-screen pt-44 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-24">
           <span className="text-brand-primary font-black uppercase tracking-[0.3em] text-[10px] block mb-6">Our Culinary Network</span>
           <h1 className="text-7xl font-display font-black tracking-tight mb-8 leading-none italic uppercase">Vetted Guest <br /><span className="text-brand-primary">Hosts.</span></h1>
           <p className="text-xl text-gray-400 max-w-2xl font-medium italic">We only partner with established culinary institutions that share our passion for excellence.</p>
        </header>

        <div className="grid md:grid-cols-2 gap-12">
          {RESTAURANTS.map((res, idx) => (
            <motion.div 
              key={res.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="card-premium group !p-0 overflow-hidden flex flex-col sm:flex-row h-full transition-shadow hover:shadow-2xl hover:shadow-brand-primary/10"
            >
               <div className="relative w-full sm:w-64 h-64 sm:h-auto overflow-hidden">
                  <img src={res.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={res.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 flex items-center gap-2 px-3 py-1.5 bg-brand-primary text-white rounded-xl shadow-xl">
                     <Star className="w-3 h-3 fill-current" />
                     <span className="text-[10px] font-black">{res.rating}</span>
                  </div>
               </div>
               
               <div className="p-10 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                     <div>
                        <h3 className="text-3xl font-display font-black group-hover:text-brand-primary transition-colors mb-2 uppercase italic">{res.name}</h3>
                        <p className="text-brand-secondary font-black text-[10px] uppercase tracking-widest">{res.cuisine} Specialized</p>
                     </div>
                     <ShieldCheck className="w-6 h-6 text-green-500 opacity-20 group-hover:opacity-100 transition-opacity" />
                  </div>
                  
                  <div className="space-y-4 mb-10 flex-1">
                     <div className="flex items-center gap-3 text-gray-400">
                        <MapPin className="w-4 h-4 text-brand-primary" />
                        <span className="text-xs font-bold">{res.location}</span>
                     </div>
                     <div className="flex items-center gap-3 text-gray-400 text-xs font-bold">
                        <Clock className="w-4 h-4 text-brand-primary" />
                        <span>Average prep: 20-30m</span>
                     </div>
                  </div>

                  <Link to={`/menu?restaurant=${res.name}`} className="btn-secondary w-full justify-between group/link">
                     View Kitchen Items <ArrowRight className="w-5 h-5 group-hover/link:translate-x-2 transition-transform" />
                  </Link>
               </div>
            </motion.div>
          ))}
        </div>

        {/* Hero Section Join */}
        <section className="mt-40 text-center">
           <div className="w-24 h-24 bg-brand-cream rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 text-brand-primary shadow-inner">
              <Utensils className="w-10 h-10" />
           </div>
           <h3 className="text-5xl font-display font-black mb-8 italic">Own a <span className="text-brand-primary underline decoration-wavy underline-offset-8 decoration-white/20">Kitchen?</span></h3>
           <p className="text-gray-400 font-medium mb-12 max-w-xl mx-auto italic">Join our elite network of gourmets and reach thousands of high-end palates in your city.</p>
           <button className="btn-primary !px-12">Partner Registry</button>
        </section>
      </div>
    </div>
  );
}
