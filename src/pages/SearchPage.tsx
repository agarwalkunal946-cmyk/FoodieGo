import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ArrowLeft, History, TrendingUp, X, Star, Clock, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { FOOD_ITEMS } from '../constants';
import { FoodItem } from '../types';

const TRENDING_SEARCHES = [
  "Artisanal Pizza",
  "Blueberry Pancake",
  "Truffle Pasta",
  "Grilled Salmon",
  "Vegan Bowl",
  "Wagyu Burger"
];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<FoodItem[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim()) {
      const filtered = FOOD_ITEMS.filter(item => 
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSearch = (term: string) => {
    setQuery(term);
    if (term && !recentSearches.includes(term)) {
      setRecentSearches(prev => [term, ...prev].slice(0, 5));
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-brand-bg pt-52 pb-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12 mt-10">
          <button 
            onClick={() => navigate(-1)}
            className="p-4 bg-white rounded-2xl border border-brand-beige hover:bg-brand-primary hover:text-white transition-all shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="relative flex-1 group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-brand-primary transition-colors w-5 h-5" />
            <input 
              autoFocus
              type="text" 
              placeholder="Search dishes, cuisines..." 
              className="w-full pl-14 pr-14 py-4 bg-white rounded-[2rem] border-2 border-transparent focus:border-brand-primary focus:outline-none focus:ring-8 ring-brand-primary/5 font-bold text-lg transition-all shadow-2xl shadow-brand-primary/5"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-brand-cream rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!query ? (
            <motion.div 
              key="suggestions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <History className="w-5 h-5 text-brand-primary" />
                    <h3 className="text-sm font-black uppercase tracking-widest text-brand-dark opacity-40">Recent History</h3>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {recentSearches.map((term) => (
                      <button 
                        key={term}
                        onClick={() => handleSearch(term)}
                        className="px-6 py-3 bg-white border border-brand-beige rounded-2xl font-bold hover:border-brand-primary hover:text-brand-primary transition-all shadow-sm"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Trending */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-widest text-brand-dark">Trending Gastronomy</h3>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {TRENDING_SEARCHES.map((term, i) => (
                    <motion.button 
                      key={term}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => handleSearch(term)}
                      className="group p-6 bg-white rounded-[2rem] border border-brand-beige hover:border-brand-primary hover:shadow-2xl transition-all text-center flex flex-col items-center gap-3"
                    >
                      <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        <Search className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-sm text-brand-dark group-hover:text-brand-primary transition-colors">{term}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <h3 className="text-sm font-black uppercase tracking-widest text-brand-dark opacity-40 mb-8">
                Search Results ({results.length})
              </h3>

              <div className="grid gap-6">
                {results.length > 0 ? (
                  results.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link 
                        to={`/food/${item.id}`}
                        className="flex items-center gap-6 p-4 bg-white rounded-3xl border border-brand-beige hover:shadow-2xl transition-all group"
                      >
                        <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-black text-brand-dark text-lg group-hover:text-brand-primary transition-colors">{item.name}</h4>
                            <span className="text-brand-primary font-black text-xl">${item.price}</span>
                          </div>
                          <p className="text-gray-400 text-sm line-clamp-1 mb-3">{item.description}</p>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-xs font-black text-brand-primary uppercase">
                              <Star className="w-3.5 h-3.5 fill-current" />
                              {item.rating}
                            </div>
                            <div className="flex items-center gap-1 text-xs font-black text-gray-400 uppercase">
                              <Clock className="w-3.5 h-3.5" />
                              {item.time}
                            </div>
                            <div className="px-3 py-1 bg-brand-cream rounded-full text-[10px] font-black text-brand-dark uppercase tracking-tighter">
                              {item.category}
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-brand-beige">
                    <p className="text-gray-400 font-bold text-lg mb-4">No culinary match found for "{query}"</p>
                    <button 
                      onClick={() => setQuery('')}
                      className="text-brand-primary font-black uppercase tracking-widest text-sm hover:underline"
                    >
                      Clear Search
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
