import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Share2, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BlogPage() {
  const posts = [
    {
      title: "The Architecture of a Gourmet Burger",
      excerpt: "Unpacking the science behind the perfect patty, from the grind ratio to the structural integrity of the bun.",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
      date: "Oct 24, 2026",
      author: "Julian V.",
      tag: "Culinary Science"
    },
    {
      title: "Secrets of the Umami: Why Some Dishes Haunt Your Palette",
      excerpt: "Deep diving into the fifth taste and how our masterchefs utilize fermentation to achieve flavor transcendence.",
      image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&q=80&w=800",
      date: "Oct 20, 2026",
      author: "Elena R.",
      tag: "Flavor Profiles"
    },
    {
      title: "Express Logistics: How 15-Minute Delivery is Possible",
      excerpt: "Behind the scenes of our heat-mapped routing system and the dedicated riders making elite delivery a reality.",
      image: "https://images.unsplash.com/photo-1626244101211-396705889674?auto=format&fit=crop&q=80&w=800",
      date: "Oct 15, 2026",
      author: "Marcus M.",
      tag: "Technology"
    }
  ];

  return (
    <div className="min-h-screen pt-44 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-24">
           <span className="text-brand-primary font-black uppercase tracking-[0.3em] text-[10px] block mb-6">FoodieGo Journals</span>
           <h1 className="text-7xl font-display font-black tracking-tight mb-8 leading-none italic uppercase">Flavor <br /><span className="text-brand-primary">Philosophy.</span></h1>
           <p className="text-xl text-gray-400 max-w-2xl font-medium italic">Essays on culinary craft, guest experience, and the future of dining.</p>
        </header>

        <div className="grid lg:grid-cols-3 gap-16">
          {posts.map((post, i) => (
            <motion.div 
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="group cursor-pointer"
            >
               <div className="relative h-[400px] overflow-hidden rounded-[3rem] mb-8 shadow-2xl group-hover:shadow-brand-primary/20 transition-all duration-500">
                  <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={post.title} />
                  <div className="absolute top-6 left-6 px-4 py-2 bg-white/20 backdrop-blur-md rounded-xl text-white font-black text-[10px] uppercase tracking-widest border border-white/20">
                     {post.tag}
                  </div>
               </div>
               <div className="px-4">
                  <div className="flex items-center gap-6 mb-4 text-gray-400 font-bold text-xs uppercase tracking-widest">
                     <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-brand-primary" /> {post.date}</span>
                     <span className="flex items-center gap-2 text-brand-dark"><User className="w-4 h-4" /> {post.author}</span>
                  </div>
                  <h3 className="text-3xl font-display font-black mb-6 group-hover:text-brand-primary transition-colors leading-tight italic uppercase">{post.title}</h3>
                  <p className="text-gray-500 font-medium mb-10 line-clamp-2 italic leading-relaxed">{post.excerpt}</p>
                  <button className="flex items-center gap-4 font-black uppercase tracking-widest text-[10px] text-brand-dark hover:text-brand-primary transition-all">
                     Read Full Journal <ArrowRight className="w-4 h-4 group-hover:translate-x-3 transition-transform" />
                  </button>
               </div>
            </motion.div>
          ))}
        </div>

        {/* Newsletter In-page */}
        <section className="mt-40 bg-brand-cream rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden ring-2 ring-brand-primary/5">
           <h2 className="text-5xl font-display font-black mb-6 italic uppercase tracking-tight">The <span className="text-brand-primary">Dispatch</span></h2>
           <p className="text-gray-500 text-lg mb-12 max-w-xl mx-auto italic font-medium">Join 50k+ gourmets receiving the weekly FoodieGo newsletter. No fluff, just flavor.</p>
           <div className="max-w-md mx-auto relative group">
              <input type="email" placeholder="Your gourmet email..." className="w-full py-6 px-10 rounded-[2.5rem] bg-white border border-brand-beige focus:outline-none focus:border-brand-primary font-bold shadow-xl pr-20 transition-all group-focus-within:ring-8 group-focus-within:ring-brand-primary/5" />
              <button className="absolute right-3 top-3 bottom-3 bg-brand-primary text-white p-4 rounded-3xl hover:scale-105 transition-transform"><Share2 className="w-6 h-6" /></button>
           </div>
        </section>
      </div>
    </div>
  );
}
