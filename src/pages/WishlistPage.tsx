import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../hooks/useAppContext';
import { Heart, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import FoodCard from '../components/common/FoodCard';

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useAppContext();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen pt-40 pb-20 flex flex-col items-center justify-center text-center px-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-md">
           <div className="w-40 h-40 bg-brand-cream rounded-[3rem] flex items-center justify-center mx-auto mb-12 text-brand-primary/20 rotate-12"><Heart className="w-20 h-20" /></div>
           <h2 className="text-5xl font-display font-black mb-6 uppercase tracking-tight">Your Wishlist is <span className="text-brand-primary italic">Clear</span></h2>
           <p className="text-gray-400 font-medium mb-12">Save the signature dishes you dream of for a later feast. Your curated flavors live here.</p>
           <Link to="/menu" className="btn-primary !px-12 shadow-2xl">Start Exploring</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-44 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20">
           <div className="flex justify-between items-end gap-8 flex-wrap">
              <div>
                 <h1 className="text-6xl font-display font-black tracking-tight mb-2 uppercase italic">Elite <span className="text-brand-primary">Wishlist</span></h1>
                 <p className="text-gray-500 font-bold uppercase tracking-widest text-xs opacity-50">Reserved exclusively for your future cravings • {wishlist.length} Items</p>
              </div>
              <Link to="/menu" className="btn-secondary">Add More Tastes <ArrowRight className="ml-2 w-5 h-5" /></Link>
           </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <AnimatePresence>
            {wishlist.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="relative group">
                   <button 
                      onClick={() => toggleWishlist(item)}
                      className="absolute top-4 right-4 z-20 p-3 bg-red-500 text-white rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300"
                   >
                     <Trash2 className="w-5 h-5" />
                   </button>
                   <FoodCard item={item} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
