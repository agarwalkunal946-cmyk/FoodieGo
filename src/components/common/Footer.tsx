import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send, Smartphone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Info */}
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-8 group">
              <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-brand-primary/20">
                FG
              </div>
              <span className="text-2xl font-display font-black tracking-tighter">
                Foodie<span className="text-brand-primary">Go</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-8 leading-relaxed">
              We deliver more than just food; we deliver a premium dining experience straight to your doorstep. Quality you can taste.
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-brand-primary flex items-center justify-center transition-all duration-300 group">
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-white" />
                  </a>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <a href="#" className="h-12 w-fit px-4 rounded-xl bg-white text-brand-dark inline-flex items-center gap-3 transition-transform hover:scale-105">
                  <Smartphone className="w-5 h-5 text-brand-primary" />
                  <span className="text-sm font-black">Android App</span>
                </a>
                <a href="#" className="inline-block transition-transform hover:scale-105">
                  <img src="https://developer.apple.com/app-store/marketing/guidelines/images/badge-download-on-the-app-store.svg" alt="Download on the App Store" className="h-10 ml-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-brand-primary mb-8 underline decoration-brand-accent decoration-2 underline-offset-8">Quick Navigation</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              {['Home', 'Full Menu', 'Categories', 'Premium Deals', 'Restaurants', 'Track Order'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-white hover:translate-x-2 inline-block transition-all duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-brand-primary mb-8 underline decoration-brand-accent decoration-2 underline-offset-8">Guest Support</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              {['About Our Story', 'Contact Us', 'Help & FAQ', 'Blog & News', 'Terms of Service', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-white hover:translate-x-2 inline-block transition-all duration-300">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-brand-primary mb-8 underline decoration-brand-accent decoration-2 underline-offset-8">Join the Club</h4>
            <p className="text-gray-400 mb-6 text-sm">Subscribe for exclusive deals and the latest flavor releases.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-brand-primary transition-all pr-12"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-brand-primary text-white p-2 rounded-xl hover:scale-105 transition-transform">
                <Send className="w-5 h-5" />
              </button>
            </div>
            
            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-4 text-gray-400">
                <MapPin className="w-5 h-5 text-brand-primary" />
                <span className="text-sm">123 Flavor Street, Gourmet City, GC 5543</span>
              </div>
              <div className="flex items-center gap-4 text-gray-400">
                <Phone className="w-5 h-5 text-brand-primary" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm font-medium italic">
            © {currentYear} Foodie<span className="text-brand-primary font-black">Go</span> — Masterfully Crafted for You.
          </p>
          <div className="flex gap-8 items-center">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4 opacity-20 hover:opacity-100 transition-opacity" alt="PayPal" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" className="h-3 opacity-20 hover:opacity-100 transition-opacity" alt="Visa" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6 opacity-20 hover:opacity-100 transition-opacity" alt="Mastercard" />
          </div>
        </div>
      </div>
    </footer>
  );
}
