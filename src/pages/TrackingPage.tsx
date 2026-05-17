import { motion } from 'motion/react';
import { useAppContext } from '../hooks/useAppContext';
import { Truck, Package, UtensilsCrossed, CheckCircle2, Bike, Clock, MapPin, ChefHat, Phone, Star } from 'lucide-react';
import { useState, useEffect } from 'react';

const TRACKING_STEPS = [
  { id: 'Order placed', icon: Package, title: 'Cravings Received', desc: 'Securely relayed to restaurant' },
  { id: 'Restaurant accepted', icon: CheckCircle2, title: 'Confirmed', desc: 'Sourcing fresh ingredients' },
  { id: 'Food preparing', icon: ChefHat, title: 'Masterfully Crafted', desc: 'Chef is preparing your meal' },
  { id: 'Rider picked up', icon: Bike, title: 'On the Hub', desc: 'Rider reaching the pickup point' },
  { id: 'Out for delivery', icon: Truck, title: 'Express Voyage', desc: 'Your food is heading to you' },
  { id: 'Delivered', icon: UtensilsCrossed, title: 'Arrived!', desc: 'Bon Appétit! Enjoy your meal' },
];

export default function TrackingPage() {
  const { orders } = useAppContext();
  const [activeStep, setActiveStep] = useState(0);

  // Fake Live Updates
  useEffect(() => {
    if (orders.length > 0) {
      const interval = setInterval(() => {
        setActiveStep(prev => (prev < TRACKING_STEPS.length - 1 ? prev + 1 : prev));
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [orders]);

  if (orders.length === 0) {
    return (
      <div className="min-h-screen pt-40 pb-20 flex flex-col items-center justify-center text-center px-4">
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="card-premium p-12 max-w-sm">
           <div className="w-24 h-24 bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-8 text-brand-primary opacity-20"><Clock className="w-12 h-12" /></div>
           <h2 className="text-3xl font-black mb-4 uppercase">No current voyage</h2>
           <p className="text-gray-400 font-medium">Place an order to see our riders in action.</p>
        </motion.div>
      </div>
    );
  }

  const currentOrder = orders[0];

  return (
    <div className="min-h-screen pt-44 pb-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <header className="mb-20 text-center">
           <h1 className="text-6xl font-display font-black tracking-tight mb-4 uppercase">Track Your <span className="text-brand-primary">Journey</span></h1>
           <div className="inline-flex gap-8 p-4 bg-white rounded-3xl shadow-xl shadow-black/[0.03] border border-brand-beige">
              <div className="text-left px-6 border-r border-brand-beige">
                 <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Live Order ID</p>
                 <span className="font-display font-black text-xl">#{currentOrder.id}</span>
              </div>
              <div className="text-left px-6">
                 <p className="text-[10px] font-black uppercase text-gray-400 mb-1">ETA Arrival</p>
                 <span className="font-display font-black text-xl text-brand-primary">12 - 18 Min</span>
              </div>
           </div>
        </header>

        <div className="grid lg:grid-cols-5 gap-16 items-start">
          
          {/* Tracking List */}
          <div className="lg:col-span-2 space-y-4">
             {TRACKING_STEPS.map((step, i) => {
               const isCompleted = i < activeStep;
               const isActive = i === activeStep;
               const isUpcoming = i > activeStep;

               return (
                 <motion.div 
                    key={step.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className={`relative p-8 rounded-[2.5rem] transition-all duration-500 border-2 ${isActive ? 'bg-brand-primary shadow-2xl shadow-brand-primary/30 border-brand-primary text-white scale-105 z-10' : 'bg-white border-brand-beige text-brand-dark opacity-50'}`}
                 >
                    <div className="flex items-center gap-6">
                       <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isActive ? 'bg-white text-brand-primary' : 'bg-brand-cream text-gray-400'}`}>
                          <step.icon className={`w-7 h-7 ${isActive ? 'animate-bounce' : ''}`} />
                       </div>
                       <div>
                          <h4 className={`text-xl font-display font-black ${isActive ? 'text-white' : 'text-brand-dark'}`}>{step.title}</h4>
                          <p className={`text-xs font-bold leading-relaxed ${isActive ? 'text-white/80' : 'text-gray-400'}`}>{step.desc}</p>
                       </div>
                    </div>
                    {/* Progress Bar */}
                    {i < TRACKING_STEPS.length - 1 && (
                      <div className="absolute top-[80px] left-[61px] w-0.5 h-10 border-l-2 border-dashed border-gray-200" />
                    )}
                 </motion.div>
               );
             })}
          </div>

          {/* Map & Rider Details */}
          <div className="lg:col-span-3 h-full">
             <div className="card-premium h-full min-h-[500px] flex flex-col p-10 relative overflow-hidden bg-brand-cream/50 ring-2 ring-brand-primary/10">
                {/* Map Placeholder */}
                <div className="bg-brand-beige rounded-[2.5rem] flex-1 relative overflow-hidden ring-4 ring-white shadow-inner flex items-center justify-center group cursor-crosshair">
                   <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-74.006,40.7128,12/800x600?access_token=pk.xxx')] bg-cover opacity-60"></div>
                   <div className="relative z-10 flex flex-col items-center">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="relative mb-4">
                         <div className="absolute inset-0 bg-brand-primary/20 rounded-full blur-xl scale-150"></div>
                         <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl relative z-10">
                            <Bike className="w-8 h-8 text-brand-primary" />
                         </div>
                      </motion.div>
                      <span className="bg-brand-dark text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">Rider is 1.2km away</span>
                   </div>

                   {/* User Pin */}
                   <div className="absolute top-1/4 right-1/4">
                      <div className="w-8 h-8 bg-brand-dark text-white rounded-xl flex items-center justify-center shadow-2xl scale-110">
                         <MapPin className="w-4 h-4" />
                      </div>
                   </div>
                </div>

                {/* Rider Info Card */}
                <div className="mt-10 bg-white rounded-[2rem] p-8 shadow-2xl border border-brand-beige flex items-center justify-between group hover:-translate-y-2 transition-transform duration-500">
                   <div className="flex items-center gap-6">
                      <div className="relative">
                         <img src="https://i.pravatar.cc/100?img=12" className="w-16 h-16 rounded-2xl object-cover shadow-lg" alt="Rider" />
                         <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
                      </div>
                      <div>
                         <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Your Delivery Expert</p>
                         <h4 className="text-xl font-display font-black text-brand-dark">Marcus "Speedy" Miller</h4>
                         <div className="flex gap-1 text-brand-secondary">
                           {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                           <span className="text-[10px] font-black text-gray-400 ml-2">4.9 (1.2k+ drops)</span>
                         </div>
                      </div>
                   </div>
                   <div className="flex gap-3">
                      <button className="w-14 h-14 bg-brand-primary/10 text-brand-primary rounded-2xl flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all shadow-lg active:scale-95">
                         <Phone className="w-6 h-6" />
                      </button>
                      <button className="btn-primary !p-4 !rounded-2xl shadow-xl shadow-brand-primary/20">Chat</button>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
