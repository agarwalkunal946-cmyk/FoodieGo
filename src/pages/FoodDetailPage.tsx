import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { FOOD_ITEMS } from '../constants';
import { useAppContext } from '../hooks/useAppContext';
import { Star, Clock, ShoppingCart, Heart, ChevronLeft, Plus, Minus, ShieldCheck, Bike, Flame, Leaf } from 'lucide-react';
import { useState } from 'react';
import FoodCard from '../components/common/FoodCard';

export default function FoodDetailPage() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, wishlist, updateQuantity, cart } = useAppContext();
  const [activeTab, setActiveTab] = useState<'info' | 'reviews'>('info');
  
  const item = FOOD_ITEMS.find(i => i.id === id);
  const cartItem = cart.find(i => i.id === id);
  const isWishlisted = wishlist.some(i => i.id === id);

  if (!item) return <div className="pt-40 text-center font-black">Food not found.</div>;

  const relatedItems = FOOD_ITEMS.filter(i => i.category === item.category && i.id !== item.id).slice(0, 4);

  return (
    <div className="min-h-screen pt-44 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link to="/menu" className="inline-flex items-center gap-2 text-gray-400 font-bold hover:text-brand-primary transition-colors mb-12 group">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Back to Menu
        </Link>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-32">
          {/* Image */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="relative"
          >
            <img 
              src={item.image} 
              className="w-full aspect-[4/5] object-cover rounded-[3rem] shadow-2xl" 
              alt={item.name} 
            />
            <button 
              onClick={() => toggleWishlist(item)}
              className={`absolute top-6 right-6 p-4 rounded-2xl shadow-xl transition-all ${isWishlisted ? 'bg-brand-primary text-white' : 'bg-white/80 backdrop-blur-md text-brand-dark hover:bg-white'}`}
            >
              <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </motion.div>

          {/* Details */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <div className="flex items-center gap-4 mb-8 flex-wrap">
              <span className="px-5 py-2 rounded-2xl bg-brand-primary/10 text-brand-primary text-xs font-black uppercase tracking-widest">{item.category}</span>
              <div className="flex items-center gap-2 px-5 py-2 rounded-2xl bg-brand-accent/10">
                <Star className="w-4 h-4 text-brand-secondary fill-current" />
                <span className="text-xs font-black text-brand-secondary">{item.rating} (1.2k+ reviews)</span>
              </div>
              {item.isVeg && <span className="p-2 bg-green-100 text-green-600 rounded-xl"><Leaf className="w-5 h-5" /></span>}
              {item.spicyLevel > 1 && <span className="p-2 bg-red-100 text-red-600 rounded-xl"><Flame className="w-5 h-5" /></span>}
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-black leading-tight mb-6">{item.name}</h1>
            <p className="text-xl text-gray-500 mb-8 leading-relaxed italic">{item.description}</p>

            <div className="flex items-center gap-12 mb-12">
              <div>
                <span className="text-sm font-bold text-gray-400 block mb-2 uppercase tracking-widest">Premium Price</span>
                <span className="text-5xl font-display font-black text-brand-dark">${(item.discountPrice || item.price).toFixed(2)}</span>
              </div>
              <div className="h-16 w-px bg-brand-beige"></div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-brand-cream rounded-2xl flex items-center justify-center text-brand-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                   <span className="text-[10px] font-black uppercase text-gray-400 block">Arrival Time</span>
                   <span className="font-black text-lg">{item.prepTime}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              {cartItem ? (
                <div className="flex items-center bg-brand-cream rounded-[2rem] p-2 gap-6 min-w-[200px] justify-between border-2 border-brand-primary/10">
                  <button onClick={() => updateQuantity(item.id, -1)} className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><Minus /></button>
                  <span className="text-2xl font-black">{cartItem.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><Plus /></button>
                </div>
              ) : (
                <button onClick={() => addToCart(item)} className="btn-primary !grow !py-5 text-xl shadow-2xl shadow-brand-primary/30">
                  Add to Cart <ShoppingCart className="ml-2 w-6 h-6" />
                </button>
              )}
              <Link to="/cart" className="btn-secondary !py-5 text-xl !px-12">View Cart</Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6 p-8 bg-brand-cream rounded-[3rem]">
               <div className="flex items-center gap-4">
                  <ShieldCheck className="text-green-500 w-6 h-6" />
                  <span className="font-bold text-sm">Hygienic Prep</span>
               </div>
               <div className="flex items-center gap-4">
                  <Bike className="text-brand-primary w-6 h-6" />
                  <span className="font-bold text-sm">Express Landing</span>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs section */}
        <div className="mb-32">
           <div className="flex gap-12 border-b border-brand-beige mb-12">
              {['info', 'reviews'].map(tab => (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab as any)}
                  className={`pb-4 text-sm font-black uppercase tracking-[0.2em] transition-all relative ${activeTab === tab ? 'text-brand-primary' : 'text-gray-400'}`}
                >
                  {tab}
                  {activeTab === tab && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-brand-primary" />}
                </button>
              ))}
           </div>

           <AnimatePresence mode="wait">
              {activeTab === 'info' ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  key="info"
                  className="grid md:grid-cols-2 gap-20"
                >
                   <div>
                      <h3 className="text-2xl font-black mb-6">Ingredients Spotlight</h3>
                      <div className="flex flex-wrap gap-3">
                         {item.ingredients.map(ing => (
                           <span key={ing} className="bg-white border-2 border-brand-beige px-6 py-3 rounded-2xl font-bold text-sm hover:border-brand-primary transition-all cursor-default">{ing}</span>
                         ))}
                      </div>
                   </div>
                   <div>
                      <h3 className="text-2xl font-black mb-6">Nutritional Estimate</h3>
                      <div className="bg-white p-8 rounded-[2.5rem] border border-brand-beige flex justify-between items-center">
                         <div>
                            <span className="text-xs font-black uppercase text-gray-400 mb-1 block">Total Calories</span>
                            <span className="text-3xl font-black text-brand-secondary">{item.calories}</span>
                         </div>
                         <div className="w-12 h-12 rounded-full border-4 border-brand-accent/20 border-t-brand-accent animate-spin" />
                      </div>
                   </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  key="reviews"
                  className="space-y-12"
                >
                   {item.reviews.length > 0 ? (
                      item.reviews.map(r => (
                        <div key={r.id} className="card-premium !bg-brand-cream border-none p-10">
                           <div className="flex justify-between items-start mb-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center font-black text-brand-primary shadow-sm uppercase tracking-widest">{r.userName[0]}</div>
                                 <div>
                                    <h4 className="font-black text-lg">{r.userName}</h4>
                                    <p className="text-xs text-gray-400 font-bold">{r.date}</p>
                                 </div>
                              </div>
                              <div className="flex gap-1">
                                 {[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= r.rating ? 'fill-brand-secondary text-brand-secondary' : 'text-gray-200'}`} />)}
                              </div>
                           </div>
                           <p className="text-gray-600 font-medium leading-relaxed italic">"{r.comment}"</p>
                        </div>
                      ))
                   ) : (
                     <div className="text-center py-20 bg-brand-cream rounded-[3rem]">
                        <p className="font-bold text-gray-400">No reviews yet. Be the first to savor and speak!</p>
                     </div>
                   )}
                </motion.div>
              )}
           </AnimatePresence>
        </div>

        {/* Related */}
        <div>
           <h2 className="text-4xl font-display font-black mb-12">Clients Also <span className="text-brand-primary">Enjoyed</span></h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedItems.map(rel => <FoodCard key={rel.id} item={rel} />)}
           </div>
        </div>
      </div>
    </div>
  );
}
