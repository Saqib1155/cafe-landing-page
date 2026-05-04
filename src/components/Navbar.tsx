import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShoppingCart, Menu as MenuIcon, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-6 md:px-12 flex items-center justify-between",
        isScrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent"
      )}
    >
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-10 h-10 bg-brand-olive rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-180">
          <div className="w-4 h-4 border-2 border-white rounded-full"></div>
        </div>
        <span className={cn(
          "font-serif text-2xl font-light tracking-tight transition-colors",
          isScrolled ? "text-brand-brown" : "text-brand-brown" // Consistent brown for bento feel
        )}>
          AURA <span className="italic">&</span> BEAN
        </span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center space-x-10">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={cn(
              "text-[10px] uppercase tracking-[0.2em] font-bold transition-all hover:text-brand-accent",
              location.pathname === link.path 
                ? "text-brand-accent" 
                : "text-brand-brown/60"
            )}
          >
            {link.name}
          </Link>
        ))}
        <button className="relative text-brand-brown/60 hover:text-brand-accent transition-colors">
          <ShoppingCart className="w-4 h-4" />
          <span className="absolute -top-2 -right-2 bg-brand-olive text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
            0
          </span>
        </button>
        <Link to="/contact" className="px-6 py-2.5 bg-brand-brown text-white rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-brand-olive transition-colors">
          Visit Us
        </Link>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
      </button>

      {/* Mobile Nav Overlay */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: '100%' }}
        className="fixed inset-0 bg-brand-brown z-40 flex flex-col items-center justify-center space-y-8 md:hidden text-white"
      >
        <button 
          className="absolute top-6 right-6"
          onClick={() => setIsOpen(false)}
        >
          <X className="w-8 h-8" />
        </button>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setIsOpen(false)}
            className="text-4xl font-serif font-light tracking-wide italic"
          >
            {link.name}
          </Link>
        ))}
      </motion.div>
    </motion.nav>
  );
}
