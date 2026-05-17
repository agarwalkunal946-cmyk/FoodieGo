import { motion } from 'motion/react';
import { FOOD_ITEMS } from '../constants';
import FoodCard from '../components/common/FoodCard';
import { Gift, Zap, Timer, Flame } from 'lucide-react';

export default function DealsPage() {
  const dealItems = FOOD_ITEMS.filter(item => item.discountPrice).slice(0, 12);

  return (
    <div className="min-h-screen pt-44 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20 text-center">
           <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="inline-flex items-center gap-3 px-6 py-2 bg-brand-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest mb-6 shadow-xl shadow-brand-primary/20">
              <Zap className="w-5 h-5 fill-current" /> Lightning Offers
           </motion.div>
           <h1 className="text-7xl font-display font-black mb-6 italic uppercase tracking-tight">Today's <span className="text-brand-primary">Elite Deals</span></h1>
           <p className="text-xl text-gray-500 max-w-2xl mx-auto italic font-medium">Limited-time masterworks offered at exclusive values. Savor the savings.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          {dealItems.map((item, idx) => (
            <motion.div 
               initial={{ opacity: 0, y: 20 }} 
               animate={{ opacity: 1, y: 0 }} 
               transition={{ delay: idx * 0.1 }}
               key={item.id}
               className="relative"
            >
               <div className="absolute -top-4 -left-4 z-20 bg-brand-secondary text-brand-dark px-4 py-2 rounded-xl font-black text-xs uppercase shadow-xl rotate-[-10deg]">
                  Flash Deal
               </div>
               <FoodCard item={item} />
            </motion.div>
          ))}
        </div>

        {/* Promo Banner */}
        <section className="mt-32 p-16 bg-brand-dark rounded-[4rem] text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-primary/20 rounded-full blur-[100px] -mr-40 -mt-40"></div>
           <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div>
                 <h2 className="text-5xl font-display font-black mb-8 italic">Become a <span className="text-brand-primary">Premier</span> Member</h2>
                 <p className="text-gray-400 text-lg mb-10 leading-relaxed font-medium">Unlock 20% cashback on all orders, zero delivery fees, and priority kitchen access for just $9.99/mo.</p>
                 <button className="btn-primary !px-12 !py-5 shadow-2xl">Upgrade Now <ArrowUpRight className="ml-2 w-5 h-5" /></button>
              </div>
              <div className="grid grid-cols-2 gap-8">
                 {[
                   { icon: Gift, title: "Weekly Rewards", desc: "Suprise flavor drops" },
                   { icon: Timer, title: "Priority Slot", desc: "First in line prep" }
                 ].map((box, i) => (
                    <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-3xl">
                       <box.icon className="w-10 h-10 text-brand-primary mb-6" />
                       <h4 className="text-xl font-black mb-2">{box.title}</h4>
                       <p className="text-xs text-gray-500 font-bold">{box.desc}</p>
                    </div>
                 ))}
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}

import { ArrowUpRight } from 'lucide-react';
