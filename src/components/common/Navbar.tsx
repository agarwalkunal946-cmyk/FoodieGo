import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Heart, User as UserIcon, Menu, X, Search, LogOut } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const { cart, wishlist, user, logout } = useAppContext();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Categories', path: '/categories' },
    { name: 'Deals', path: '/deals' },
    { name: 'Restaurants', path: '/restaurants' },
    { name: 'Tracking', path: '/tracking' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
      isScrolled ? "bg-white/80 backdrop-blur-2xl shadow-xl py-3" : "bg-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div 
              whileHover={{ rotate: 15, scale: 1.1 }}
              className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-brand-primary/20"
            >
              FG
            </motion.div>
            <span className={cn(
              "text-2xl font-display font-black tracking-tighter transition-colors",
              isScrolled ? "text-brand-dark" : "text-brand-dark"
            )}>
              Foodie<span className="text-brand-primary">Go</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={cn(
                  "text-sm font-bold uppercase tracking-widest transition-all hover:text-brand-primary relative group",
                  location.pathname === link.path ? "text-brand-primary" : "text-brand-dark/60"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute -bottom-2 left-0 h-0.5 bg-brand-primary transition-all duration-300",
                  location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
                )} />
              </Link>
            ))}
          </div>

          {/* Icons/Auth */}
          <div className="flex items-center gap-2">
            <Link to="/search" className="p-3 hover:text-brand-primary transition-colors">
              <Search className="w-5 h-5" />
            </Link>
            <Link to="/wishlist" className="p-3 hover:text-brand-primary transition-colors relative group hidden sm:block">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-2 right-2 w-4 h-4 bg-brand-primary text-white text-[8px] font-black rounded-full flex items-center justify-center animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="p-3 bg-brand-dark text-white rounded-2xl relative group hover:bg-brand-primary transition-all shadow-lg hover:shadow-brand-primary/30">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-secondary text-brand-dark text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white shadow-md">
                  {cartCount}
                </span>
              )}
            </Link>

            <div className="h-8 w-px bg-brand-beige mx-2 hidden sm:block" />

            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/dashboard" className="flex items-center gap-2 group">
                  <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-brand-beige group-hover:border-brand-primary transition-all">
                    <img src={user.avatar || "https://i.pravatar.cc/100"} alt={user.name} />
                  </div>
                </Link>
                <button 
                  onClick={logout}
                  className="p-3 hover:text-red-500 transition-colors hidden sm:block"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary !py-2.5 !px-6 text-sm hidden sm:flex">
                Log In
              </Link>
            )}

            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-3 bg-brand-beige rounded-2xl ml-2"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-brand-dark/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col h-full p-8">
              <div className="flex justify-between items-center mb-12">
                <span className="text-2xl font-display font-black text-white">Foodie<span className="text-brand-primary">Go</span></span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-3 bg-white/10 rounded-2xl text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link 
                      to={link.path} 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "text-4xl font-display font-black uppercase transition-colors",
                        location.pathname === link.path ? "text-brand-primary" : "text-white/40 hover:text-white"
                      )}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto pt-10 border-t border-white/10 grid grid-cols-2 gap-4">
                <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="btn-secondary !bg-white/5 !text-white !border-white/10">
                  <Heart className="w-5 h-5 mr-2" /> Wishlist
                </Link>
                <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="btn-secondary !bg-white/5 !text-white !border-white/10">
                  <UserIcon className="w-5 h-5 mr-2" /> Profile
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
