import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../hooks/useAppContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Wallet, ShoppingCart, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useAppContext();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);
  const deliveryFee = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.1;
  const total = subtotal + deliveryFee + tax;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-40 pb-20 flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-lg"
        >
          <div className="w-40 h-40 bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-10 text-brand-primary placeholder:opacity-20 animate-pulse">
            <ShoppingCart className="w-20 h-20" />
          </div>
          <h2 className="text-5xl font-display font-black mb-6 uppercase tracking-tight">Your Cravings are waiting</h2>
          <p className="text-gray-400 font-medium mb-12 italic">It looks like you haven't added any flavor to your cart yet. Let's fix that!</p>
          <Link to="/menu" className="btn-primary !px-12 !py-5 shadow-2xl">Discover Deliciousness</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-44 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16">
           <h1 className="text-6xl font-display font-black tracking-tight mb-2 uppercase italic">Review Your <span className="text-brand-primary">Taste</span></h1>
           <p className="text-gray-500 font-bold uppercase tracking-widest text-xs opacity-50">You have {cart.length} unique items in your selection</p>
        </header>

        <div className="grid lg:grid-cols-3 gap-16 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence>
              {cart.map((item, idx) => (
                <motion.div 
                  layout
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="card-premium flex flex-col md:flex-row gap-10 p-10 group relative"
                >
                  <div className="relative w-full md:w-32 h-32 flex-shrink-0">
                    <img src={item.image} className="w-full h-full object-cover rounded-[2rem] shadow-lg" alt={item.name} />
                  </div>

                  <div className="flex-1 flex flex-col sm:flex-row justify-between gap-6">
                    <div>
                      <h4 className="text-2xl font-black mb-2 group-hover:text-brand-primary transition-colors">{item.name}</h4>
                      <p className="text-sm text-gray-400 font-medium mb-6 uppercase tracking-widest">{item.restaurant}</p>
                      <div className="flex items-center gap-6">
                        <div className="flex items-center bg-brand-cream rounded-2xl p-1.5 border border-brand-beige">
                          <button onClick={() => updateQuantity(item.id, -1)} className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><Minus className="w-4 h-4" /></button>
                          <span className="w-12 text-center text-xl font-black">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><Plus className="w-4 h-4" /></button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-between py-2">
                       <span className="text-3xl font-display font-black text-brand-dark">${((item.discountPrice || item.price) * item.quantity).toFixed(2)}</span>
                       <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors flex items-center gap-2 font-black text-[10px] uppercase tracking-widest"
                       >
                         <Trash2 className="w-4 h-4" /> Remove Item
                       </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link to="/menu" className="inline-flex items-center gap-4 text-brand-primary font-black uppercase tracking-widest text-sm hover:translate-x-3 transition-transform">
               <ShoppingBag className="w-5 h-5" /> Continue Shopping
            </Link>
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-1 sticky top-32">
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="bg-brand-dark text-white rounded-[3rem] p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden relative"
            >
               {/* Aesthetic Glow */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>

               <h3 className="text-3xl font-display font-black mb-10 border-b border-white/10 pb-6 uppercase italic">The Check</h3>
               
               <div className="space-y-6 mb-12">
                  <div className="flex justify-between font-bold text-gray-400">
                    <span>Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-400">
                    <span>Delivery Service</span>
                    <span className={deliveryFee === 0 ? "text-green-400" : "text-white"}>{deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-400">
                    <span>Estimated Tax (10%)</span>
                    <span className="text-white">${tax.toFixed(2)}</span>
                  </div>
               </div>

               <div className="pt-8 border-t border-white/10 mb-12">
                  <div className="flex justify-between items-end">
                     <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary block mb-2">Total Amount</span>
                        <span className="text-5xl font-display font-black text-white">${total.toFixed(2)}</span>
                     </div>
                     <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand-primary">
                        <Wallet className="w-7 h-7" />
                     </div>
                  </div>
               </div>

               <button 
                  onClick={() => navigate('/checkout')}
                  className="btn-primary w-full !bg-brand-primary hover:!bg-brand-primary/90 !py-6 text-xl shadow-[0_20px_40px_-10px_rgba(255,71,26,0.6)] group"
               >
                  Place Cravings Now <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" />
               </button>

               <div className="mt-8 flex items-center justify-center gap-2 opacity-30">
                  <ShieldCheck className="w-4 h-4 text-green-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest italic">Encrypted Secure Transaction</span>
               </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
