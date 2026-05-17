import { motion } from 'motion/react';
import { Search, MapPin, ChevronRight, Star, Bike, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative pt-44 pb-40 overflow-hidden bg-brand-cream">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-3xl -mr-96 -mt-96 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-secondary/5 rounded-full blur-3xl -ml-40 -mb-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-brand-beige shadow-sm mb-8"
            >
              <span className="flex h-2 w-2 rounded-full bg-brand-primary animate-ping"></span>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-brand-dark">FoodieGo — Premium Delivery</span>
            </motion.div>

            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-6xl md:text-8xl font-display font-black leading-[0.95] tracking-tight mb-8 text-brand-dark"
            >
              Gourmet Dining, <br />
              <span className="relative">
                <span className="text-brand-primary italic">Delivered</span>
                <motion.svg 
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="absolute -bottom-4 left-0 w-full h-4 text-brand-secondary" viewBox="0 0 100 10" preserveAspectRatio="none"
                >
                  <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
                </motion.svg>
              </span>
              <br /> to Your Door.
            </motion.h1>

            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-gray-500 mb-10 max-w-lg leading-relaxed"
            >
              Experience a collection of masterfully crafted dishes from world-class restaurants. Fresh ingredients, high-speed delivery, and uncompromising taste.
            </motion.p>

            {/* Search Bar */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-12 mt-8 p-3 bg-white rounded-[2.5rem] shadow-2xl border border-brand-beige group hover:shadow-brand-primary/5 transition-all"
            >
              <div className="flex-1 flex items-center gap-4 px-6 py-4">
                <MapPin className="text-brand-primary w-6 h-6" />
                <input 
                  type="text" 
                  placeholder="Enter delivery address..." 
                  className="w-full bg-transparent focus:outline-none font-bold text-brand-dark placeholder:text-gray-300"
                />
              </div>
              <Link to="/search" className="btn-primary flex items-center justify-center">
                Find Food <Search className="w-5 h-5 ml-2" />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-8"
            >
              {[
                { label: 'Orders Completed', val: '25k+', icon: Bike },
                { label: 'Happy Guests', val: '12k+', icon: Users },
                { label: 'Expert Chefs', val: '150+', icon: Star },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col border-l-2 border-brand-beige pl-6">
                  <span className="text-2xl font-display font-black text-brand-dark">{stat.val}</span>
                  <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-tight">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Image Section */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-[600px] object-cover rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)]"
                alt="Main Food Dish"
              />
              
              {/* Floating Cards */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 glass p-6 rounded-[2rem] shadow-2xl flex items-center gap-4 border-white/50"
              >
                <div className="w-14 h-14 bg-brand-primary rounded-2xl flex items-center justify-center text-white">
                  <Star className="w-7 h-7 fill-current" />
                </div>
                <div>
                  <p className="text-2xl font-black text-brand-dark">4.9/5</p>
                  <p className="text-[10px] uppercase font-black text-gray-400">Guest Rating</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-10 -left-10 glass p-6 rounded-[2rem] shadow-2xl flex items-center gap-4 border-white/50"
              >
                <div className="w-14 h-14 bg-brand-secondary rounded-2xl flex items-center justify-center text-white">
                  <Clock className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-2xl font-black text-brand-dark">15 min</p>
                  <p className="text-[10px] uppercase font-black text-gray-400">Fast Arrival</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-1/2 -right-12 bg-white p-4 rounded-full shadow-2xl shadow-brand-primary/20"
              >
                <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center border-4 border-brand-primary/20">
                    <Bike className="w-10 h-10 text-brand-primary" />
                </div>
              </motion.div>
            </div>

            {/* Aesthetic Blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-primary/20 rounded-full blur-[120px] -z-0 scale-125"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
