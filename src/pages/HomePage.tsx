import { motion } from 'motion/react';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import Featured from '../components/home/Featured';
import HowItWorks from '../components/home/HowItWorks';
import { ShieldCheck, Award, ThumbsUp, ArrowRight, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <Categories />
      <Featured />
      <HowItWorks />
      
      {/* Featured Promo */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-cream rounded-[4rem] p-12 md:p-24 relative overflow-hidden">
             <div className="grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                >
                   <img 
                      src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1200" 
                      className="rounded-[3rem] shadow-2xl h-[500px] w-full object-cover"
                      alt="Promotional Food"
                   />
                </motion.div>
                <div>
                   <h2 className="text-5xl font-display font-black leading-tight mb-8">Authentic Flavors, <span className="text-brand-primary">Traditional Recipes</span>.</h2>
                   <p className="text-gray-500 text-lg mb-12 leading-relaxed">
                      We partner with artisans who respect the craft of cooking. No shortcuts, just pure, unadulterated flavor that tells a story in every bite.
                   </p>
                   <div className="space-y-6 mb-12">
                      {[
                        { icon: Award, text: "Award-winning partner restaurants" },
                        { icon: ShieldCheck, text: "Rigorous health & safety protocols" },
                        { icon: ThumbsUp, text: "Uncompromising quality assurance" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4 group">
                           <div className="w-10 h-10 bg-brand-primary text-white rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                              <item.icon className="w-5 h-5" />
                           </div>
                           <span className="font-bold text-brand-dark">{item.text}</span>
                        </div>
                      ))}
                   </div>
                   <Link to="/about" className="btn-secondary">
                      Learn Our Story <ArrowRight className="w-5 h-5 ml-2" />
                   </Link>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* App Promo */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-dark rounded-[4rem] p-12 md:p-24 relative overflow-hidden">
             <div className="grid lg:grid-cols-2 gap-20 items-center">
                <div className="relative z-10">
                   <h2 className="text-5xl md:text-7xl font-display font-black text-white leading-none mb-8 italic">Deliciousness on <br /><span className="text-brand-primary">Demand.</span></h2>
                   <p className="text-gray-400 text-lg mb-12 max-w-md">Download our mobile app for exclusive deals, faster checkouts, and real-time order tracking with live alerts.</p>
                   <div className="flex flex-wrap gap-4">
                      <a href="#" className="hover:scale-105 transition-transform">
                         <img src="https://developer.apple.com/app-store/marketing/guidelines/images/badge-download-on-the-app-store.svg" className="h-[60px]" alt="App Store" />
                      </a>
                      <a href="#" className="h-[60px] px-5 rounded-xl bg-white text-brand-dark flex items-center gap-3 hover:scale-105 transition-transform border border-white/10">
                         <Smartphone className="w-6 h-6 text-brand-primary" />
                         <span className="leading-tight">
                            <span className="block text-[10px] font-black uppercase tracking-widest text-gray-500">Get the</span>
                            <span className="block text-lg font-black">Android App</span>
                         </span>
                      </a>
                   </div>
                </div>
                <div className="relative h-[400px] md:h-[600px] mt-12 md:mt-0">
                   <motion.img 
                      initial={{ y: 100, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 1 }}
                      src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800" 
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[280px] md:w-[350px] object-cover rounded-t-[3rem] shadow-2xl"
                      alt="Mobile App"
                   />
                </div>
             </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
