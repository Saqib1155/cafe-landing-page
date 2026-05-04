import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-brown text-brand-beige border-t border-brand-beige pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-8 group">
            <div className="w-8 h-8 bg-brand-olive rounded-full flex items-center justify-center transition-transform duration-500 group-hover:rotate-180">
              <div className="w-3 h-3 border-2 border-white rounded-full"></div>
            </div>
            <span className="font-serif text-xl font-light tracking-tight text-white uppercase">
              Aura <span className="italic">&</span> Bean
            </span>
          </Link>
          <p className="text-xs opacity-70 leading-loose max-w-xs font-light">
            Bringing the heritage of global coffee culture to your morning ritual. Mindfully roasted, beautifully served.
          </p>
          <div className="flex space-x-4 mt-8">
            <Instagram className="w-5 h-5 cursor-pointer hover:text-brand-accent transition-colors" />
            <Facebook className="w-5 h-5 cursor-pointer hover:text-brand-accent transition-colors" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-brand-accent transition-colors" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-lg font-medium text-white mb-6 underline underline-offset-8 decoration-brand-accent/30">Explore</h4>
          <ul className="space-y-4 text-sm opacity-80">
            <li><Link to="/" className="hover:text-brand-accent transition-colors">Home</Link></li>
            <li><Link to="/menu" className="hover:text-brand-accent transition-colors">Menu</Link></li>
            <li><Link to="/about" className="hover:text-brand-accent transition-colors">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-brand-accent transition-colors">Visit Us</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-serif text-lg font-medium text-white mb-6 underline underline-offset-8 decoration-brand-accent/30">Contact</h4>
          <ul className="space-y-4 text-sm opacity-80">
            <li className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 mt-1 text-brand-accent" />
              <span>124 Artisan Ave, <br />San Francisco, CA 94103</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-brand-accent" />
              <span>(555) 123-4567</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-brand-accent" />
              <span>hello@aurabrew.coffee</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-serif text-lg font-medium text-white mb-6 underline underline-offset-8 decoration-brand-accent/30">Mailing List</h4>
          <p className="text-xs opacity-70 mb-4">Join our community for brew guides and exclusive offers.</p>
          <div className="flex flex-col space-y-3">
            <input 
              type="email" 
              placeholder="Your email address"
              className="bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
            />
            <button className="bg-brand-accent text-brand-brown font-bold rounded-full py-3 text-sm hover:bg-white transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 mt-20 pt-8 flex flex-col md:row items-center justify-between text-[11px] opacity-40 tracking-widest uppercase">
        <p>© 2026 Aura Brew Coffee Roasters. All rights reserved.</p>
        <div className="flex space-x-8 mt-4 md:mt-0">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
