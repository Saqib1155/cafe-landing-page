import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  key?: string | number;
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8 }}
      className="bento-card bg-white group relative h-full flex flex-col shadow-soft"
    >
      <Link to={`/menu/${item.id}`} className="block overflow-hidden h-64">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      </Link>
      
      <div className="p-8 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <Link to={`/menu/${item.id}`}>
            <h3 className="text-xl font-serif font-bold group-hover:text-brand-accent transition-colors leading-tight">{item.name}</h3>
          </Link>
          <span className="font-serif italic font-medium text-brand-accent text-xl">${item.price.toFixed(2)}</span>
        </div>
        <p className="text-sm opacity-60 leading-relaxed mb-6 line-clamp-2">
          {item.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex space-x-2">
            {item.isPopular && (
              <span className="bg-brand-olive/10 text-brand-olive text-[9px] uppercase tracking-widest px-3 py-1 rounded-full font-bold">
                Special
              </span>
            )}
            <span className="bg-brand-cream text-brand-brown/40 text-[9px] uppercase tracking-widest px-3 py-1 rounded-full font-bold">
              {item.category}
            </span>
          </div>
          
          <button className="w-10 h-10 rounded-full bg-brand-brown text-white flex items-center justify-center hover:bg-brand-accent transition-all duration-300 shadow-md">
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
