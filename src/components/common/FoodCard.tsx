import React from 'react';
import { motion } from 'motion/react';
import { Star, Clock, ShoppingCart, Heart, Flame, Leaf, ChevronRight } from 'lucide-react';
import { FoodItem } from '../../types';
import { useAppContext } from '../../hooks/useAppContext';
import { Link } from 'react-router-dom';

interface FoodCardProps {
  item: FoodItem;
  key?: React.Key;
  layout?: boolean | string;
}

export default function FoodCard({ item }: FoodCardProps) {
  const { addToCart, toggleWishlist, wishlist } = useAppContext();
  const isWishlisted = wishlist.some(i => i.id === item.id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card-premium group relative overflow-hidden flex flex-col h-full !p-0"
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {item.discountPrice && (
          <span className="bg-brand-primary text-white text-[10px] font-black uppercase px-2 py-1 rounded-lg shadow-lg">
            -{Math.round(((item.price - item.discountPrice) / item.price) * 100)}%
          </span>
        )}
        {item.isVeg && (
          <span className="bg-green-500 text-white p-1 rounded-lg">
            <Leaf className="w-3 h-3" />
          </span>
        )}
        {item.spicyLevel > 1 && (
          <span className="bg-red-500 text-white p-1 rounded-lg">
            <Flame className="w-3 h-3" />
          </span>
        )}
      </div>

      {/* Heart */}
      <button 
        onClick={(e) => { e.preventDefault(); toggleWishlist(item); }}
        className={`absolute top-4 right-4 z-10 p-2.5 rounded-xl border border-white/20 backdrop-blur-md transition-all ${isWishlisted ? 'bg-brand-primary text-white' : 'bg-white/50 text-brand-dark hover:bg-white'}`}
      >
        <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
      </button>

      {/* Image Container */}
      <Link to={`/food/${item.id}`} className="relative h-64 overflow-hidden">
        <img 
          src={item.image} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
          alt={item.name} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8 translate-y-4 group-hover:translate-y-0 duration-500 transition-transform">
          <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest text-brand-dark">View Details</span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-8 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-1.5 bg-brand-accent/10 px-2 py-1 rounded-lg">
            <Star className="w-3 h-3 text-brand-secondary fill-current" />
            <span className="text-[10px] font-black text-brand-secondary">{item.rating}</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <Clock className="w-3 h-3" />
            <span className="text-[10px] font-black uppercase">{item.prepTime}</span>
          </div>
        </div>

        <Link to={`/food/${item.id}`} className="block">
          <h4 className="text-xl font-display font-black leading-tight mb-2 group-hover:text-brand-primary transition-colors line-clamp-1">{item.name}</h4>
        </Link>
        <p className="text-sm text-gray-500 mb-6 line-clamp-2 leading-relaxed">{item.description}</p>

        <div className="mt-auto pt-6 border-t border-brand-beige flex justify-between items-center">
          <div>
            <span className="text-xs text-gray-400 font-bold block mb-1">Price</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-display font-black text-brand-dark">${(item.discountPrice || item.price).toFixed(2)}</span>
              {item.discountPrice && (
                <span className="text-sm text-gray-300 line-through font-bold">${item.price.toFixed(2)}</span>
              )}
            </div>
          </div>
          <button 
            onClick={() => addToCart(item)}
            className="w-14 h-14 bg-brand-dark text-white rounded-2xl flex items-center justify-center hover:bg-brand-primary hover:rotate-90 transition-all duration-500 shadow-xl hover:shadow-brand-primary/40 group active:scale-90"
          >
            <ShoppingCart className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
