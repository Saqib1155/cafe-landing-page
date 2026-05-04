import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import MenuCard from '../components/MenuCard';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'coffee' | 'beverages' | 'desserts' | 'snacks'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { label: 'All', value: 'all' },
    { label: 'Coffee', value: 'coffee' },
    { label: 'Beverages', value: 'beverages' },
    { label: 'Desserts', value: 'desserts' },
    { label: 'Snacks', value: 'snacks' },
  ];

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.span 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="text-brand-accent font-serif italic text-lg block mb-4"
        >
          Our Offerings
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif font-bold mb-8"
        >
          Curated for the Season
        </motion.h1>
        
        {/* Search & Filter */}
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-brown/30" />
            <input 
              type="text"
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white rounded-full py-4 pl-14 pr-6 border-none shadow-soft focus:ring-2 focus:ring-brand-accent/20 transition-all outline-none"
            />
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value as any)}
                className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === cat.value 
                    ? 'bg-brand-brown text-white' 
                    : 'bg-white text-brand-brown/60 hover:bg-brand-beige shadow-sm'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredItems.length === 0 && (
        <div className="text-center py-20 opacity-40">
          <h3 className="text-2xl font-serif italic">No items found matching your selection.</h3>
        </div>
      )}
    </div>
  );
}
