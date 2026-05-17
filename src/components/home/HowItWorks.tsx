import { motion } from 'motion/react';
import { MousePointer2, Wallet, Bike, Heart } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    { 
      icon: MousePointer2, 
      color: "bg-orange-500", 
      title: "Choose your taste", 
      desc: "Browse our curated selection of top-tier restaurants and signature dishes." 
    },
    { 
      icon: Wallet, 
      color: "bg-amber-500", 
      title: "Seamless Payment", 
      desc: "Securely pay with multiple methods. Premium experience, zero hassle." 
    },
    { 
      icon: Bike, 
      color: "bg-brand-primary", 
      title: "Express Delivery", 
      desc: "Our riders ensure your food arrives hot and fresh in record time." 
    },
    { 
      icon: Heart, 
      color: "bg-red-500", 
      title: "Savor the Flavor", 
      desc: "Unbox and experience the craft of masterchefs at your own table." 
    },
  ];

  return (
    <section className="py-32 bg-brand-dark text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-black mb-8"
          >
            How it <span className="text-brand-primary">Works</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 max-w-xl mx-auto"
          >
            Four simple steps to elevate your dining experience from ordinary to extraordinary.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-4 gap-12">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="relative group text-center"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[calc(50%+2rem)] w-full h-px border-t border-dashed border-white/10 z-0"></div>
              )}
              
              <div className={`w-24 h-24 ${step.color} rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-2xl group-hover:rotate-12 transition-transform duration-500 relative z-10`}>
                <step.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-black mb-4 tracking-tight">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
