import { motion } from 'framer-motion';
import { ChevronRight, Droplets, Leaf, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MENU_ITEMS, TESTIMONIALS } from '../data/menu';
import MenuCard from '../components/MenuCard';

export default function Home() {
  const features = [
    { icon: Coffee, title: 'Artisanal Roasts', desc: 'Sourced from the highest altitudes world-wide.' },
    { icon: Leaf, title: 'Ethical Sourcing', desc: 'Direct-trade partnerships that support farmers.' },
    { icon: Droplets, title: 'Water Purity', desc: 'Triple-filtered reverse osmosis for every cup.' },
  ];

  return (
    <div className="pt-24 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[160px] md:auto-rows-[180px]">
        
        {/* Main Hero Card - 8x4 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-8 md:row-span-4 bento-card relative group"
        >
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1024" 
              alt="Cafe Interior"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 to-transparent" />
          </div>
          <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12 text-white">
            <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-4">
              Brewed with <br /><i className="font-light">Pure Passion.</i>
            </h1>
            <p className="text-white/80 text-lg mb-8 max-w-md font-light leading-relaxed">
              Experience the warmth of artisanal roasting and the comfort of our cozy morning haven.
            </p>
            <Link to="/menu" className="w-fit px-8 py-3 bg-white text-brand-brown rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-white transition-colors">
              Explore Menu
            </Link>
          </div>
        </motion.div>

        {/* Featured Drink Card - 4x2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-4 md:row-span-2 bento-card bg-brand-olive p-8 flex flex-col justify-between text-white"
        >
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 mb-2 block">Seasonal Special</span>
            <h2 className="text-3xl font-light">Spiced Maple <br />Latte</h2>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-4xl font-serif font-light">$6.50</span>
            <Link to="/menu/2" className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-brand-olive transition-colors">
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

        {/* Ambiance Card - 4x2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-4 md:row-span-2 bento-card"
        >
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600" 
            alt="Interior" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Visit Info Card - 4x2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="md:col-span-4 md:row-span-2 bento-card bg-white p-8 flex flex-col justify-between shadow-sm"
        >
          <h3 className="text-2xl">Find Us</h3>
          <div className="space-y-1">
            <p className="text-sm font-medium">124 Heritage Way</p>
            <p className="text-sm opacity-60 italic">San Francisco, CA</p>
          </div>
          <div className="pt-4 border-t border-brand-cream flex justify-between items-center">
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Open Daily</span>
            <span className="text-sm font-medium">07:00 — 20:00</span>
          </div>
        </motion.div>

        {/* Philosophy Card - 5x2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="md:col-span-5 md:row-span-2 bento-card bg-brand-brown p-8 flex flex-col justify-center text-white relative"
        >
          <div className="relative z-10">
            <p className="text-xl leading-relaxed font-light mb-4 italic">
              "We believe every cup tells a story of the farmers, the soil, and the morning sun."
            </p>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-accent">— Our Philosophy</span>
          </div>
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-brand-accent rounded-full opacity-20 blur-2xl"></div>
        </motion.div>

        {/* Newsletter Card - 3x2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="md:col-span-3 md:row-span-2 bento-card bg-brand-sand p-6 flex flex-col items-center justify-center text-center"
        >
          <h4 className="text-[10px] font-bold uppercase tracking-widest mb-3 opacity-60">The Journal</h4>
          <p className="text-sm font-serif mb-4 leading-snug">Get weekly recipes and brewing tips.</p>
          <div className="w-full flex gap-1">
            <input 
              type="text" 
              placeholder="Email" 
              className="flex-1 bg-white/50 border-none rounded-full px-4 py-2 text-xs focus:ring-1 focus:ring-brand-olive outline-none placeholder:text-brand-brown/40"
            />
            <button className="w-8 h-8 bg-brand-brown text-white rounded-full flex items-center justify-center hover:bg-brand-accent transition-colors">+</button>
          </div>
        </motion.div>
      </div>

      {/* Stats/Feature Grid */}
      <section className="py-24 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-brand-beige mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full border border-brand-accent/20 flex items-center justify-center mb-6 group-hover:bg-brand-accent group-hover:border-brand-accent transition-all duration-500">
                <f.icon className="w-6 h-6 text-brand-accent group-hover:text-brand-brown transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">{f.title}</h3>
              <p className="text-sm opacity-60 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 bg-brand-beige/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-accent font-serif italic text-lg mb-4 block">The Experience</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
              More than just a <br />
              morning routine.
            </h2>
            <p className="text-brand-brown/70 leading-loose mb-10 text-lg">
              At Aura Brew, we believe every cup tells a story. From the volcanic soils of Ethiopia to our minimal, sun-drenched café in San Francisco, we invite you to slow down and savor the nuance of artisanal craft.
            </p>
            <Link to="/about" className="flex items-center space-x-3 font-bold uppercase tracking-[0.2em] text-xs text-brand-brown hover:text-brand-accent transition-colors group">
              <span>Discover the Aura way</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mt-12"
            >
              <img 
                src="https://images.unsplash.com/photo-1497933321188-941f9ad36b12?q=80&w=800&auto=format&fit=crop" 
                alt="Coffee" 
                className="rounded-3xl shadow-2xl h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop" 
                alt="Interior" 
                className="rounded-3xl shadow-2xl h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Best Sellers Grid */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-brand-accent font-serif italic text-lg mb-4 block">Guest Favorites</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold">Best Sellers</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {MENU_ITEMS.filter(i => i.isPopular).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <MenuCard item={item} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-16">
          <Link to="/menu" className="inline-block border-2 border-brand-brown px-12 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-brand-brown hover:text-white transition-all duration-300">
            View Full Menu
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-brand-brown text-brand-beige overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            <div className="lg:col-span-1">
              <h2 className="text-4xl font-serif font-bold text-white mb-8 italic">What our <br />community says.</h2>
              <div className="flex space-x-4">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-brand-accent hover:border-brand-accent transition-all duration-300">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-brand-accent hover:border-brand-accent transition-all duration-300">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white/5 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/5"
                >
                  <p className="text-lg font-serif italic mb-10 leading-relaxed opacity-80">
                    "{t.content}"
                  </p>
                  <div className="flex items-center space-x-4">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-sm text-white">{t.name}</h4>
                      <p className="text-[10px] uppercase tracking-widest opacity-40">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
