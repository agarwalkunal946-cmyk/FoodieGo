import { motion } from 'motion/react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, UtensilsCrossed, ArrowRight, Share2, Printer } from 'lucide-react';

export default function OrderSuccess() {
  const location = useLocation();
  const orderId = location.state?.orderId || "CE-XXXXXXX";

  return (
    <div className="min-h-screen pt-40 pb-20 flex items-center justify-center bg-brand-cream/20 px-4">
      <div className="max-w-3xl w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card-premium p-16 text-center shadow-[0_60px_100px_-20px_rgba(0,0,0,0.1)] relative overflow-hidden"
        >
          {/* Confetti-like shapes */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-3xl -ml-16 -mt-16"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand-secondary/10 rounded-full blur-3xl -mr-16 -mb-16"></div>

          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10, stiffness: 100, delay: 0.2 }}
            className="w-32 h-32 bg-green-500 text-white rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-green-500/30"
          >
            <CheckCircle2 className="w-16 h-16" />
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-display font-black mb-6 uppercase tracking-tight">Cravings <span className="text-brand-primary italic">Accepted!</span></h1>
          <p className="text-xl text-gray-400 font-medium mb-12 max-w-lg mx-auto leading-relaxed">Your order <span className="text-brand-dark font-black">#{orderId}</span> has been masterfully placed and is being relayed to the kitchen.</p>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: UtensilsCrossed, label: "Food Prep", val: "Starting soon" },
              { icon: Truck, label: "Est. Delivery", val: "25-35 min" },
              { icon: Package, label: "Status", val: "Confirmed" },
            ].map((stat, i) => (
              <div key={i} className="p-6 bg-brand-cream rounded-3xl border border-brand-beige">
                <stat.icon className="w-8 h-8 text-brand-primary mx-auto mb-4" />
                <p className="text-[10px] font-black uppercase text-gray-400 mb-1">{stat.label}</p>
                <p className="text-sm font-black text-brand-dark">{stat.val}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
             <Link to="/tracking" className="btn-primary flex-1 !p-5 shadow-2xl">
                Track Live Order <ArrowRight className="w-5 h-5 ml-2" />
             </Link>
             <button className="btn-secondary !p-5 flex-1">
                Print Invoice <Printer className="w-5 h-5 ml-2" />
             </button>
          </div>

          <button className="mt-12 text-sm font-black uppercase tracking-widest text-gray-300 hover:text-brand-primary transition-colors flex items-center gap-2 mx-auto decoration-2 underline-offset-8">
            <Share2 className="w-4 h-4" /> Share with flavor-seekers
          </button>
        </motion.div>
      </div>
    </div>
  );
}
