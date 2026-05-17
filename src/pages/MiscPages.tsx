import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, HelpCircle, FileText, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="min-h-screen pt-44 pb-20">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-32">
             <motion.h1 
                initial={{ y: 30, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                className="text-7xl md:text-8xl font-display font-black uppercase italic leading-[0.9] mb-8"
              >
                The Art of <br /><span className="text-brand-primary">Elite Delivery.</span>
              </motion.h1>
              <p className="text-xl text-gray-500 font-medium leading-relaxed italic">
                 FoodieGo isn't just a logistics platform; it's a bridge between world-class culinary art and your dining room table. We believe every meal should be a masterpiece.
              </p>
          </div>

          <div className="grid md:grid-cols-2 gap-20 items-center mb-40">
             <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800" className="rounded-[4rem] shadow-2xl h-[600px] w-full object-cover" alt="Cooking" />
             <div className="space-y-12">
                <div className="space-y-6">
                   <h2 className="text-4xl font-display font-black tracking-tight italic">Our <span className="text-brand-primary">Obsession</span></h2>
                   <p className="text-gray-400 font-medium leading-relaxed">We source directly from partners who define the culinary scene. From artisanal pastas to contemporary fusion, our selection process is as rigorous as our delivery timing is precise.</p>
                </div>
                <div className="grid grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <span className="text-5xl font-display font-black text-brand-dark">150+</span>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-tight">Master Chefs Partnered</p>
                   </div>
                   <div className="space-y-2">
                      <span className="text-5xl font-display font-black text-brand-dark">15m</span>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-tight">Avg. Response Time</p>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="min-h-screen pt-44 pb-20">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-32 items-start">
             <div>
                <header className="mb-20">
                   <h1 className="text-7xl font-display font-black tracking-tight mb-8 uppercase italic leading-none">Open A <br /><span className="text-brand-primary">Signal.</span></h1>
                   <p className="text-xl text-gray-400 font-medium italic">Our guest support team is available 24/7 for gourmets in need.</p>
                </header>

                <div className="space-y-12">
                   {[
                      { icon: Mail, label: "Digital Dispatch", val: "concierge@foodiego.com" },
                      { icon: Phone, label: "Voice Channel", val: "+1 (888) FOODIE-GO" },
                      { icon: MapPin, label: "Central Hub", val: "777 Flavor District, Gourmet City" },
                   ].map((item, i) => (
                     <motion.div initial={{ x: -20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.1 }} key={i} className="flex items-center gap-8 group">
                        <div className="w-20 h-20 bg-brand-cream rounded-[2rem] flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-500 shadow-xl group-hover:rotate-12">
                           <item.icon className="w-8 h-8" />
                        </div>
                        <div>
                           <p className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-[0.2em]">{item.label}</p>
                           <p className="text-2xl font-display font-black text-brand-dark">{item.val}</p>
                        </div>
                     </motion.div>
                   ))}
                </div>
             </div>

             <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="card-premium !p-12 md:!p-20 shadow-[0_80px_150px_-30px_rgba(255,71,26,0.15)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
                <h3 className="text-4xl font-display font-black mb-12 uppercase italic">Inquiry <span className="text-brand-primary">Form</span></h3>
                <form className="space-y-8">
                   <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                         <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Identity</label>
                         <input type="text" placeholder="Your full name" className="w-full bg-brand-cream border border-brand-beige rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary font-bold transition-all" />
                      </div>
                      <div className="space-y-3">
                         <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Channel</label>
                         <input type="email" placeholder="Your email address" className="w-full bg-brand-cream border border-brand-beige rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary font-bold transition-all" />
                      </div>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">The Message</label>
                      <textarea rows={6} placeholder="How can we elevate your journey today?" className="w-full bg-brand-cream border border-brand-beige rounded-3xl px-6 py-4 focus:outline-none focus:border-brand-primary font-bold transition-all"></textarea>
                   </div>
                   <button className="btn-primary w-full !py-6 text-xl shadow-2xl shadow-brand-primary/30 group">
                      Dispatch Message <Send className="w-6 h-6 ml-2 group-hover:translate-x-3 group-hover:-translate-y-3 transition-transform" />
                   </button>
                </form>
             </motion.div>
          </div>
       </div>
    </div>
  );
}

export function FAQPage() {
  return (
    <div className="min-h-screen pt-44 pb-20">
       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center mb-24">
             <h1 className="text-7xl font-display font-black tracking-tight mb-8 uppercase italic">Knowledge <span className="text-brand-primary">Vault.</span></h1>
             <p className="text-xl text-gray-400 font-medium italic">Everything you need to know about navigating FoodieGo.</p>
          </header>

          <div className="space-y-8">
             {[
                { q: "What defines an Elite restaurant?", a: "Each partner is hand-vetted for kitchen hygiene, ingredient quality, and culinary consistency by our panel of expert gourmets." },
                { q: "How does Express Voyage work?", a: "Our AI-powered routing system coordinates with heat-mapped delivery modules to ensure 15-minute averages in urban cores." },
                { q: "Is anonymous dining supported?", a: "While we prioritize personalized profiles, we offer high-security checkout for guests valuing extreme privacy." },
                { q: "Can I schedule a celebratory feast?", a: "Our scheduling engine allows for precise 5-minute delivery windows up to 7 days in advance." },
             ].map((item, i) => (
                <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1 }} key={i} className="card-premium !bg-brand-cream border-none p-10 hover:!bg-white hover:ring-2 hover:ring-brand-primary transition-all">
                   <h3 className="text-2xl font-black mb-4 flex items-center gap-4">
                      <HelpCircle className="w-6 h-6 text-brand-primary flex-shrink-0" />
                      {item.q}
                   </h3>
                   <p className="text-gray-500 font-medium leading-relaxed ml-10 italic">{item.a}</p>
                </motion.div>
             ))}
          </div>

          <div className="mt-20 p-12 bg-brand-dark rounded-[3rem] text-center text-white relative overflow-hidden">
             <div className="absolute top-0 left-0 w-32 h-32 bg-brand-primary/20 rounded-full blur-3xl -ml-16 -mt-16"></div>
             <h3 className="text-3xl font-display font-black mb-6 italic">Still <span className="text-brand-primary underline decoration-brand-secondary decoration-wavy underline-offset-8">Questioning?</span></h3>
             <p className="text-gray-400 mb-10 font-bold">Contact our concierge team directly for bespoke support.</p>
             <Link to="/contact" className="btn-primary !px-12 !py-4 shadow-2xl">Connect Directly</Link>
          </div>
       </div>
    </div>
  );
}
