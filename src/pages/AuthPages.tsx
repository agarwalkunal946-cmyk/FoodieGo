import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User as UserIcon, ArrowRight, Github, KeyRound, ShieldCheck } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { setUser } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Dummy Auth Logic
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setUser({
      id: 'usr-' + Math.random().toString(36).substr(2, 9),
      email,
      name: isLogin ? (email.split('@')[0] || 'Gourmet Guest') : name,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
    });
    
    setIsLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen pt-44 pb-20 flex items-center justify-center bg-brand-cream/30 px-4 overflow-hidden relative">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-[120px] -mr-96 -mt-96"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-secondary/5 rounded-full blur-[100px] -ml-40 -mb-40"></div>

      <div className="max-w-xl w-full relative z-10">
        <motion.div 
          layout
          className="card-premium !p-12 md:!p-16 shadow-[0_80px_150px_-30px_rgba(0,0,0,0.15)] ring-1 ring-white"
        >
          <header className="text-center mb-12">
             <Link to="/" className="inline-flex items-center gap-2 mb-8 group mx-auto">
                <div className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-brand-primary/20 rotate-12 group-hover:rotate-0 transition-transform">
                  CE
                </div>
             </Link>
             <h2 className="text-5xl font-display font-black mb-4 uppercase tracking-tight italic">
                {isLogin ? 'Welcome ' : 'Join the '} 
                <span className="text-brand-primary">Elite</span>
             </h2>
             <p className="text-gray-400 font-medium">Access your personalized gourmet dashboard.</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: 'auto', opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 ml-2">Display Name</label>
                  <div className="relative group">
                    <UserIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-brand-primary transition-colors" />
                    <input 
                      type="text" required 
                      className="w-full pl-16 pr-8 py-5 bg-brand-cream border border-brand-beige rounded-3xl focus:outline-none focus:border-brand-primary font-bold transition-all" 
                      placeholder="e.g. Jean-Luc Godard"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 ml-2">Email Identity</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-brand-primary transition-colors" />
                <input 
                  type="email" required 
                  className="w-full pl-16 pr-8 py-5 bg-brand-cream border border-brand-beige rounded-3xl focus:outline-none focus:border-brand-primary font-bold transition-all" 
                  placeholder="name@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 ml-2">Secret Code</label>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-brand-primary transition-colors" />
                <input 
                  type="password" required 
                  className="w-full pl-16 pr-8 py-5 bg-brand-cream border border-brand-beige rounded-3xl focus:outline-none focus:border-brand-primary font-bold transition-all" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {isLogin && (
              <div className="text-right">
                <button type="button" className="text-xs font-black uppercase tracking-widest text-brand-primary hover:text-brand-dark transition-colors">Forgot Access Code?</button>
              </div>
            )}

            <button 
              type="submit" 
              disabled={isLoading}
              className="btn-primary w-full !py-6 text-xl shadow-2xl shadow-brand-primary/20 relative"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-3">
                   <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                   <span>Authenticating...</span>
                </div>
              ) : (
                <>{isLogin ? 'Grant Access' : 'Create Account'} <ArrowRight className="ml-2 w-6 h-6" /></>
              )}
            </button>
          </form>

          <div className="mt-12">
             <div className="relative mb-12">
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-brand-beige"></div>
                <span className="relative bg-white px-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-300 block w-fit mx-auto">Social Gateway</span>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-brand-cream hover:bg-white border border-brand-beige hover:border-brand-primary transition-all group">
                   <KeyRound className="w-5 h-5 text-gray-400 group-hover:text-brand-primary" />
                   <span className="text-xs font-black uppercase tracking-widest opacity-60">OTP</span>
                </button>
                <button className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-brand-cream hover:bg-white border border-brand-beige hover:border-brand-primary transition-all group">
                   <Github className="w-5 h-5 text-gray-400 group-hover:text-brand-dark" />
                   <span className="text-xs font-black uppercase tracking-widest opacity-60">Auth-X</span>
                </button>
             </div>
          </div>

          <div className="mt-12 text-center">
             <p className="text-gray-400 font-medium">
                {isLogin ? "New to the platform?" : "Already apart of the elite?"}{' '}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="font-black text-brand-primary ml-2 underline decoration-2 underline-offset-4 hover:text-brand-dark transition-colors"
                >
                  {isLogin ? 'Register Now' : 'Sign In'}
                </button>
             </p>
          </div>

          <div className="mt-12 pt-12 border-t border-brand-beige flex items-center justify-center gap-3">
             <ShieldCheck className="w-5 h-5 text-green-500" />
             <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">256-Bit SSL Gourmet Guarded</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
