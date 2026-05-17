import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../hooks/useAppContext';
import { useNavigate, Link } from 'react-router-dom';
import { 
  User as UserIcon, Settings, Package, Heart, LogOut, 
  ChevronRight, MapPin, Mail, Phone, Clock, CreditCard, 
  CheckCircle2, Box, Truck, ArrowUpRight
} from 'lucide-react';

export default function DashboardPage() {
  const { user, logout, orders, wishlist } = useAppContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'settings'>('overview');

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  if (!user) return null;

  const stats = [
    { label: 'Total Orders', val: orders.length, icon: Package, color: 'text-brand-primary bg-brand-primary/10' },
    { label: 'Wishlisted', val: wishlist.length, icon: Heart, color: 'text-red-500 bg-red-50' },
    { label: 'Saved Addresses', val: 2, icon: MapPin, color: 'text-brand-secondary bg-brand-secondary/10' },
  ];

  return (
    <div className="min-h-screen pt-44 pb-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-4 gap-12 items-start">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
             <div className="card-premium p-10 text-center mb-8 bg-brand-dark text-white shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/20 rounded-full blur-2xl -mr-12 -mt-12"></div>
                <div className="relative z-10">
                   <div className="w-24 h-24 rounded-[2rem] overflow-hidden border-4 border-white/10 mx-auto mb-6 group cursor-pointer ring-4 ring-brand-primary/20">
                      <img src={user.avatar || `https://i.pravatar.cc/150?u=${user.email}`} className="group-hover:scale-110 transition-transform duration-500" alt={user.name} />
                   </div>
                   <h2 className="text-2xl font-display font-black tracking-tight mb-2">{user.name}</h2>
                   <p className="text-sm font-medium text-gray-400 mb-8">{user.email}</p>
                   <Link to="/profile/edit" className="btn-primary !py-2.5 !px-6 text-xs w-full !bg-white/10 hover:!bg-white/20 !border-white/10">Manage Account</Link>
                </div>
             </div>

             <div className="bg-white rounded-[2.5rem] p-4 shadow-xl border border-brand-beige space-y-2">
                {[
                  { id: 'overview', icon: UserIcon, label: 'Profile Hub' },
                  { id: 'orders', icon: Package, label: 'Order History' },
                  { id: 'settings', icon: Settings, label: 'Preferences' }
                ].map(item => (
                  <button 
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === item.id ? 'bg-brand-primary text-white shadow-lg' : 'text-gray-400 hover:bg-brand-cream hover:text-brand-dark'}`}
                  >
                    <div className="flex items-center gap-3">
                       <item.icon className="w-5 h-5" />
                       {item.label}
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-30" />
                  </button>
                ))}
                <button 
                  onClick={logout}
                  className="w-full flex items-center gap-3 p-4 rounded-2xl font-black text-xs uppercase tracking-widest text-red-500 hover:bg-red-50 transition-all mt-4"
                >
                  <LogOut className="w-5 h-5" />
                  Terminate Session
                </button>
             </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
             <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div 
                    key="overview" 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-12"
                  >
                     <div className="grid sm:grid-cols-3 gap-8">
                        {stats.map((stat, i) => (
                          <div key={i} className="card-premium p-8 group hover:-translate-y-2 transition-transform duration-500">
                             <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${stat.color} transition-transform group-hover:rotate-12`}>
                                <stat.icon className="w-6 h-6" />
                             </div>
                             <p className="text-sm font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                             <h4 className="text-4xl font-display font-black text-brand-dark">{stat.val}</h4>
                          </div>
                        ))}
                     </div>

                     <div className="grid md:grid-cols-2 gap-12">
                        <section className="space-y-6">
                           <h3 className="text-2xl font-black flex items-center gap-3 italic">Active <span className="text-brand-primary">Missions</span></h3>
                           {orders.length > 0 && orders[0].status !== 'Delivered' ? (
                             <div className="card-premium p-8 !bg-brand-dark text-white ring-8 ring-brand-primary/5">
                                <div className="flex justify-between items-start mb-8">
                                   <div>
                                      <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Current Vessel</p>
                                      <h4 className="text-xl font-display font-black tracking-tight italic">Order #{orders[0].id}</h4>
                                   </div>
                                   <div className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center animate-pulse">
                                      <Truck className="w-6 h-6" />
                                   </div>
                                </div>
                                <div className="space-y-2 mb-8">
                                   <div className="flex justify-between text-xs font-bold text-gray-400">
                                      <span>Status: <span className="text-brand-primary uppercase tracking-widest">{orders[0].status}</span></span>
                                      <span>ETA: 12m</span>
                                   </div>
                                   <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                      <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} className="h-full bg-brand-primary" />
                                   </div>
                                </div>
                                <Link to="/tracking" className="btn-primary !w-full !py-3 !text-sm !bg-white/10 hover:!bg-white/20 !border-white/10">Live Radar View</Link>
                             </div>
                           ) : (
                             <div className="card-premium p-10 border-dashed border-2 bg-brand-cream border-brand-beige text-center">
                                <Box className="w-12 h-12 text-brand-beige mx-auto mb-4" />
                                <p className="font-bold text-gray-400">All voyages completed.</p>
                             </div>
                           )}
                        </section>

                        <section className="space-y-6">
                           <h3 className="text-2xl font-black flex items-center gap-3 italic">Saved <span className="text-brand-primary">Strongholds</span></h3>
                           <div className="space-y-4">
                              {[
                                { name: 'The Penthouse', addr: '12-A Sky Towers, Gourmet Ave.', icon: MapPin },
                                { name: 'Corporate Office', addr: 'Block-D, Tech Hub North', icon: CreditCard }
                              ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-6 bg-white border border-brand-beige rounded-3xl hover:border-brand-primary transition-all group">
                                   <div className="flex items-center gap-4">
                                      <div className="w-12 h-12 bg-brand-cream rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-brand-primary transition-colors">
                                         <item.icon className="w-6 h-6" />
                                      </div>
                                      <div>
                                         <h4 className="font-black text-sm">{item.name}</h4>
                                         <p className="text-[10px] text-gray-400 font-bold">{item.addr}</p>
                                      </div>
                                   </div>
                                   <ArrowUpRight className="w-5 h-5 text-gray-200 group-hover:text-brand-primary transition-colors" />
                                </div>
                              ))}
                              <button className="w-full py-4 border-2 border-dashed border-brand-beige rounded-3xl text-[10px] font-black uppercase tracking-widest text-brand-primary hover:bg-brand-primary/5 transition-all">+ Add New Satellite</button>
                           </div>
                        </section>
                     </div>
                  </motion.div>
                )}

                {activeTab === 'orders' && (
                  <motion.div 
                    key="orders" 
                    initial={{ opacity: 0, x: 20 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                     <h3 className="text-4xl font-display font-black italic">Voyage <span className="text-brand-primary">Chronicles</span></h3>
                     {orders.length > 0 ? (
                        <div className="space-y-6">
                           {orders.map((o, idx) => (
                             <div key={o.id} className="card-premium flex flex-col md:flex-row justify-between items-center p-10 group bg-white hover:bg-brand-cream transition-all">
                                <div className="flex gap-8 items-center">
                                   <div className="w-16 h-16 bg-brand-cream rounded-[1.5rem] flex items-center justify-center text-brand-primary group-hover:bg-white transition-all">
                                      <Package className="w-8 h-8" />
                                   </div>
                                   <div>
                                      <p className="text-[10px] font-black uppercase text-gray-400 mb-1">{new Date(o.timestamp).toLocaleDateString()}</p>
                                      <h4 className="text-2xl font-display font-black">#{o.id}</h4>
                                      <p className="text-sm font-bold text-brand-secondary">{o.items.length} exquisite selections</p>
                                   </div>
                                </div>
                                <div className="flex flex-col items-end gap-4 mt-6 md:mt-0">
                                   <span className="text-3xl font-display font-black text-brand-dark">${o.total.toFixed(2)}</span>
                                   <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest border border-green-100">
                                      <CheckCircle2 className="w-3 h-3" /> Delivered
                                   </div>
                                </div>
                             </div>
                           ))}
                        </div>
                     ) : (
                       <div className="text-center py-32 bg-brand-cream rounded-[4rem]">
                          <p className="text-gray-400 font-bold italic">No history recorded yet. Start your journey at the menu.</p>
                       </div>
                     )}
                  </motion.div>
                )}

                {activeTab === 'settings' && (
                  <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-premium !p-12 space-y-12">
                     <h3 className="text-3xl font-display font-black italic">Preference <span className="text-brand-primary">Command</span></h3>
                     <div className="space-y-8 max-w-lg">
                        <div className="flex items-center justify-between p-6 bg-brand-cream rounded-3xl">
                           <div>
                              <p className="font-black text-sm mb-1">Newsletter Clearance</p>
                              <p className="text-[10px] text-gray-400 font-medium">Receive exclusive gourmet signals weekly.</p>
                           </div>
                           <div className="w-14 h-8 bg-brand-primary rounded-full relative p-1 cursor-pointer">
                              <div className="w-6 h-6 bg-white rounded-full absolute right-1"></div>
                           </div>
                        </div>
                        <div className="flex items-center justify-between p-6 bg-brand-cream rounded-3xl">
                           <div>
                              <p className="font-black text-sm mb-1">Stealth Mode (Private Profile)</p>
                              <p className="text-[10px] text-gray-400 font-medium">Conceal identity from other gourmet explorers.</p>
                           </div>
                           <div className="w-14 h-8 bg-brand-beige rounded-full relative p-1 cursor-pointer">
                              <div className="w-6 h-6 bg-white rounded-full absolute left-1"></div>
                           </div>
                        </div>
                        <button className="btn-primary !w-full !rounded-2xl shadow-xl">Synchronize Changes</button>
                     </div>
                  </motion.div>
                )}
             </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
