import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, SlidersHorizontal, Star, Flame, Leaf, X } from 'lucide-react';
import { FOOD_ITEMS, CATEGORIES } from '../constants';
import FoodCard from '../components/common/FoodCard';
import { useSearchParams } from 'react-router-dom';

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState(50);
  const [minRating, setMinRating] = useState(0);
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [isSpicyOnly, setIsSpicyOnly] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const activeCategory = searchParams.get('category') || 'All';

  const filteredItems = useMemo(() => {
    return FOOD_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesPrice = (item.discountPrice || item.price) <= priceRange;
      const matchesRating = item.rating >= minRating;
      const matchesVeg = !isVegOnly || item.isVeg;
      const matchesSpicy = !isSpicyOnly || item.spicyLevel > 0;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating && matchesVeg && matchesSpicy;
    });
  }, [searchTerm, activeCategory, priceRange, minRating, isVegOnly, isSpicyOnly]);

  return (
    <div className="min-h-screen pt-44 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 underline decoration-brand-accent decoration-[6px] underline-offset-[20px]">
          <h1 className="text-6xl font-display font-black tracking-tight mb-4 uppercase">Explore Our <span className="text-brand-primary">Menu</span></h1>
          <p className="text-gray-500 font-medium">Fine dining delivered directly to your sanctum.</p>
        </div>

        {/* Search & Categories */}
        <div className="bg-white rounded-[3rem] p-8 shadow-xl shadow-black/[0.03] border border-brand-beige mb-12">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="relative flex-1 group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-brand-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search your favorite flavor..." 
                className="w-full pl-16 pr-8 py-5 bg-brand-cream rounded-2xl focus:outline-none focus:ring-2 ring-brand-primary/20 font-bold transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap gap-3 justify-center">
              {['All', ...CATEGORIES.map(c => c.name)].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSearchParams({ category: cat })}
                  className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-brand-primary text-white shadow-lg' : 'bg-brand-cream text-gray-500 hover:bg-brand-beige'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`p-5 rounded-2xl transition-all ${isFilterOpen ? 'bg-brand-dark text-white' : 'bg-brand-cream text-brand-dark hover:bg-brand-primary hover:text-white'}`}
            >
              <SlidersHorizontal className="w-6 h-6" />
            </button>
          </div>

          {/* Advanced Filters Drawer */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mt-8 pt-8 border-t border-brand-beige"
              >
                <div className="grid md:grid-cols-4 gap-12">
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-widest mb-6 opacity-30">Max Price: ${priceRange}</h4>
                    <input 
                      type="range" min="0" max="100" step="5"
                      className="w-full h-2 bg-brand-beige rounded-lg appearance-none cursor-pointer accent-brand-primary"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-widest mb-6 opacity-30">Min Rating: {minRating}+</h4>
                    <div className="flex gap-2">
                       {[1, 2, 3, 4, 5].map(star => (
                         <button 
                            key={star} 
                            onClick={() => setMinRating(star)}
                            className={`p-2 rounded-xl border ${minRating >= star ? 'bg-brand-accent/20 border-brand-accent text-brand-secondary' : 'bg-brand-cream border-transparent text-gray-300'}`}
                         >
                           <Star className={`w-5 h-5 ${minRating >= star ? 'fill-current' : ''}`} />
                         </button>
                       ))}
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <button 
                      onClick={() => setIsVegOnly(!isVegOnly)}
                      className={`flex-1 p-4 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${isVegOnly ? 'border-green-500 bg-green-50 text-green-600' : 'border-brand-beige bg-white text-gray-400'}`}
                    >
                      <Leaf className="w-6 h-6" />
                      <span className="text-[10px] font-black uppercase">Pure Veg</span>
                    </button>
                    <button 
                      onClick={() => setIsSpicyOnly(!isSpicyOnly)}
                      className={`flex-1 p-4 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${isSpicyOnly ? 'border-red-500 bg-red-50 text-red-600' : 'border-brand-beige bg-white text-gray-400'}`}
                    >
                      <Flame className="w-6 h-6" />
                      <span className="text-[10px] font-black uppercase">Spicy</span>
                    </button>
                  </div>
                  <div className="flex items-end">
                    <button 
                      onClick={() => {
                        setPriceRange(100);
                        setMinRating(0);
                        setIsVegOnly(false);
                        setIsSpicyOnly(false);
                        setSearchTerm('');
                        setSearchParams({ category: 'All' });
                      }}
                      className="w-full py-4 border-2 border-brand-beige rounded-2xl font-black text-xs uppercase tracking-widest hover:border-red-500 hover:text-red-500 transition-all"
                    >
                      Clear All Filters
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-12">
            <AnimatePresence>
              {filteredItems.map((item, idx) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <FoodCard item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-40">
            <div className="w-32 h-32 bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-10 text-brand-primary/20">
              <Search className="w-16 h-16" />
            </div>
            <h3 className="text-4xl font-display font-black mb-4 uppercase tracking-tight text-brand-dark">No tastes match your search</h3>
            <p className="text-gray-400 font-medium">Try broadening your criteria or reset the filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
