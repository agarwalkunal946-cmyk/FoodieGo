import { motion } from 'motion/react';
import { FOOD_ITEMS } from '../../constants';
import FoodCard from '../common/FoodCard';
import { Link } from 'react-router-dom';

export default function Featured() {
  const featuredItems = FOOD_ITEMS.slice(0, 8);

  return (
    <section className="py-32 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block py-1 px-4 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-black uppercase tracking-widest mb-6"
          >
            Editor's Choice
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-black mb-6"
          >
            Signature <span className="text-brand-primary">Dishes</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg"
          >
            A curated selection of our most loved and masterfully crafted dishes, hand-picked for the ultimate gourmet experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {featuredItems.map((item, i) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link to="/menu" className="btn-primary !px-12 !py-5 shadow-2xl group">
            Explore Full Menu 
            <motion.span 
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="ml-2"
            >
              →
            </motion.span>
          </Link>
        </div>
      </div>
    </section>
  );
}
