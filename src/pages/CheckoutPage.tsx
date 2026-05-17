import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAppContext } from '../hooks/useAppContext';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, ChevronRight, CheckCircle2, ShoppingBag, Clock, ShieldCheck } from 'lucide-react';
import { Order } from '../types';

export default function CheckoutPage() {
  const { cart, user, addOrder, clearCart } = useAppContext();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (cart.length === 0) navigate('/menu');
    if (!user) navigate('/login');
  }, [cart, user, navigate]);

  const subtotal = cart.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);
  const total = subtotal + (subtotal > 50 ? 0 : 5.99) + (subtotal * 0.1);

  const handleOrder = async () => {
    setIsLoading(true);
    // Fake Processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newOrder: Order = {
      id: `CE-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      items: [...cart],
      total,
      status: 'Order placed',
      timestamp: Date.now(),
      address: address || 'Default Address',
    };

    addOrder(newOrder);
    clearCart();
    setIsLoading(false);
    navigate('/order-success', { state: { orderId: newOrder.id } });
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-32 pb-20 bg-brand-cream/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-16 items-start">
          
          <div className="lg:col-span-2 space-y-12">
            <header className="mb-12">
               <h1 className="text-6xl font-display font-black tracking-tight mb-2 uppercase italic">Finalize <span className="text-brand-primary">Journey</span></h1>
               <p className="text-gray-500 font-bold uppercase tracking-widest text-xs opacity-50">Securely completing your gourmet order</p>
            </header>

            {/* Steps Navigation */}
            <div className="flex gap-1 items-center mb-12">
               {[1, 2].map(s => (
                 <div key={s} className="flex items-center gap-1 flex-1">
                   <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${step >= s ? 'bg-brand-primary text-white' : 'bg-brand-beige text-gray-400'}`}>{s}</div>
                   <div className={`h-1 flex-1 rounded-full ${step > s ? 'bg-brand-primary' : 'bg-brand-beige'}`} />
                 </div>
               ))}
               <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${step === 3 ? 'bg-brand-primary text-white' : 'bg-brand-beige text-gray-400'}`}>3</div>
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                  className="card-premium space-y-10"
                >
                  <div className="flex items-center gap-4 text-brand-primary mb-6">
                    <MapPin className="w-8 h-8" />
                    <h3 className="text-3xl font-display font-black tracking-tighter">Delivery Details</h3>
                  </div>
                  <div className="space-y-6">
                     <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Location Name / Save As</label>
                        <input type="text" placeholder="e.g. Home, Penthouse, Office" className="w-full bg-brand-cream border border-brand-beige rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary font-bold" />
                     </div>
                     <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Detailed Address</label>
                        <textarea 
                          rows={4} 
                          placeholder="Street name, floor, apartment number..." 
                          className="w-full bg-brand-cream border border-brand-beige rounded-3xl px-6 py-4 focus:outline-none focus:border-brand-primary font-bold transition-all"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                        />
                     </div>
                  </div>
                   <button onClick={() => setStep(2)} className="btn-primary w-full shadow-lg">Proceed to Payment <ChevronRight className="ml-2 w-5 h-5" /></button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                  className="card-premium space-y-10 focus-within:shadow-2xl transition-shadow"
                >
                  <div className="flex items-center gap-4 text-brand-primary mb-6">
                    <CreditCard className="w-8 h-8" />
                    <h3 className="text-3xl font-display font-black tracking-tighter">Choose Payment</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                     <button 
                        onClick={() => setPaymentMethod('card')}
                        className={`p-8 rounded-[2.5rem] border-2 flex flex-col items-center gap-4 transition-all ${paymentMethod === 'card' ? 'border-brand-primary bg-brand-primary/5 text-brand-primary' : 'border-brand-beige bg-white text-gray-400 opacity-60'}`}
                     >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${paymentMethod === 'card' ? 'bg-brand-primary text-white' : 'bg-gray-100'}`}><CreditCard className="w-6 h-6" /></div>
                        <span className="font-black uppercase tracking-[0.2em] text-[10px]">Secure Card Payment</span>
                     </button>
                     <button 
                        onClick={() => setPaymentMethod('cod')}
                        className={`p-8 rounded-[2.5rem] border-2 flex flex-col items-center gap-4 transition-all ${paymentMethod === 'cod' ? 'border-brand-primary bg-brand-primary/5 text-brand-primary' : 'border-brand-beige bg-white text-gray-400 opacity-60'}`}
                     >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${paymentMethod === 'cod' ? 'bg-brand-primary text-white' : 'bg-gray-100'}`}><ShoppingBag className="w-6 h-6" /></div>
                        <span className="font-black uppercase tracking-[0.2em] text-[10px]">Cash on Delivery</span>
                     </button>
                  </div>

                  {paymentMethod === 'card' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pt-6 border-t border-brand-beige">
                       <div className="grid sm:grid-cols-2 gap-6">
                          <input type="text" placeholder="Card Number" className="w-full bg-brand-cream border border-brand-beige rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary font-bold" />
                          <input type="text" placeholder="Card Holder" className="w-full bg-brand-cream border border-brand-beige rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary font-bold" />
                          <input type="text" placeholder="MM/YY" className="w-full bg-brand-cream border border-brand-beige rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary font-bold" />
                          <input type="password" placeholder="CVV" className="w-full bg-brand-cream border border-brand-beige rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary font-bold" />
                       </div>
                    </motion.div>
                  )}
                  
                  <div className="flex gap-4">
                    <button onClick={() => setStep(1)} className="btn-secondary !flex-1">Back</button>
                    <button 
                      onClick={handleOrder} 
                      disabled={isLoading}
                      className="btn-primary !flex-[2] relative overflow-hidden"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Processing...</span>
                        </div>
                      ) : (
                        <>Finalize & Pay ${(total).toFixed(2)}</>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Sidebar - Small Summary */}
          <div className="lg:col-span-1">
             <div className="card-premium !bg-brand-cream border-none p-10 space-y-8 sticky top-32">
                <h3 className="text-xl font-black mb-6 flex items-center gap-3"><ShoppingBag className="text-brand-primary" /> Order Draft</h3>
                <div className="space-y-6 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar">
                   {cart.map(item => (
                     <div key={item.id} className="flex justify-between items-center text-sm">
                        <span className="font-bold">{item.quantity}x <span className="text-gray-400 font-medium">{item.name}</span></span>
                        <span className="font-black">${((item.discountPrice || item.price) * item.quantity).toFixed(2)}</span>
                     </div>
                   ))}
                </div>
                <div className="h-px bg-brand-beige mb-6" />
                <div className="space-y-4 mb-10">
                   <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                      <span>Total Amount</span>
                      <span className="text-brand-dark">${total.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                      <span>Delivery Time</span>
                      <span className="text-brand-primary">25-35 min</span>
                   </div>
                </div>
                <div className="p-6 bg-white rounded-3xl border border-brand-beige space-y-4">
                   <div className="flex items-center gap-3">
                      <ShieldCheck className="w-5 h-5 text-green-500" />
                      <span className="text-[10px] font-black uppercase text-gray-500">Premium Guarantee</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-brand-secondary" />
                      <span className="text-[10px] font-black uppercase text-gray-500">Live Heat Tracking</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const AnimatePresence = ({ children, mode }: any) => <>{children}</>;
