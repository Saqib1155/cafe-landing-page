import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-24 pb-24">
      {/* Header */}
      <section className="py-24 px-6 text-center">
        <motion.span 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="text-brand-accent font-serif italic text-lg block mb-4"
        >
          Say Hello
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight italic"
        >
          Connect <span className="not-italic font-bold font-serif">with us.</span>
        </motion.h1>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-16"
        >
          <div className="space-y-10">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 rounded-full bg-brand-beige flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-3 opacity-40">Visit Us</h4>
                <p className="text-xl font-serif flex flex-col">
                  <span>124 Artisan Avenue</span>
                  <span>San Francisco, CA 94103</span>
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 rounded-full bg-brand-beige flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-3 opacity-40">Hours</h4>
                <div className="text-xl font-serif flex flex-col">
                  <div className="flex justify-between w-64">
                    <span>Mon — Fri</span>
                    <span>7AM — 6PM</span>
                  </div>
                  <div className="flex justify-between w-64">
                    <span>Sat — Sun</span>
                    <span>8AM — 4PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 rounded-full bg-brand-beige flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-3 opacity-40">Inquiries</h4>
                <p className="text-xl font-serif">hello@aurabrew.coffee</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest opacity-40">Follow our journal</h4>
            <div className="flex space-x-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <button key={i} className="w-14 h-14 rounded-full border border-brand-brown/10 flex items-center justify-center hover:bg-brand-brown hover:text-white transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-12 rounded-[3.5rem] shadow-soft"
        >
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 ml-4">Full Name</label>
              <input 
                type="text" 
                className="w-full bg-brand-beige/30 border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all"
                placeholder="Jane Cooper"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 ml-4">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-brand-beige/30 border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all"
                placeholder="jane@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 ml-4">Message</label>
              <textarea 
                rows={5}
                className="w-full bg-brand-beige/30 border-none rounded-[2rem] px-6 py-5 focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all resize-none"
                placeholder="How can we help?"
              />
            </div>
            <button className="w-full bg-brand-brown text-white py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-brand-accent transition-all duration-500 shadow-xl shadow-brand-brown/10">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>

      {/* Map Placeholder */}
      <section className="mt-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="rounded-[4rem] overflow-hidden h-[500px] relative">
          <div className="absolute inset-0 bg-[#e5e3df] flex items-center justify-center overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" 
              alt="City Map Texture" 
              className="w-full h-full object-cover opacity-30 grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-brand-accent flex items-center justify-center animate-pulse text-white">
                <MapPin className="w-8 h-8" />
              </div>
              <p className="mt-6 font-serif italic text-2xl font-bold">You'll find us here.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
