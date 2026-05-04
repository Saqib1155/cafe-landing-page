import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Minus, Plus, Heart } from 'lucide-react';
import { useState } from 'react';
import { MENU_ITEMS } from '../data/menu';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Medium');
  
  const item = MENU_ITEMS.find(i => i.id === id);

  if (!item) {
    return (
      <div className="pt-40 text-center">
        <h2 className="text-3xl font-serif">Product Not Found</h2>
        <button onClick={() => navigate('/menu')} className="mt-4 text-brand-accent font-bold uppercase tracking-widest text-xs">Back to Menu</button>
      </div>
    );
  }

  const sizes = ['Small', 'Medium', 'Large'];

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-brand-brown/60 hover:text-brand-accent transition-colors mb-12 uppercase tracking-widest text-xs font-bold"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-[3rem] overflow-hidden shadow-2xl relative group"
        >
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full aspect-square object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <button className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-red-500 transition-all duration-300">
            <Heart className="w-6 h-6" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-10"
        >
          <div>
            <span className="bg-brand-accent/10 text-brand-accent text-[11px] uppercase tracking-[0.2em] px-4 py-2 rounded-full font-bold mb-6 inline-block">
              {item.category}
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">{item.name}</h1>
            <p className="text-2xl font-serif italic text-brand-accent font-medium">${item.price.toFixed(2)}</p>
          </div>

          <p className="text-brand-brown/60 leading-loose text-lg">
            {item.description}
          </p>

          <div className="space-y-6 pt-6 border-t border-brand-brown/10">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4 opacity-40">Choose Size</h4>
              <div className="flex space-x-4">
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                      selectedSize === size 
                        ? 'bg-brand-brown text-white' 
                        : 'bg-white text-brand-brown/60 border border-brand-brown/5 shadow-sm'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
              <div className="flex items-center space-x-6 bg-white rounded-full px-6 py-4 shadow-sm border border-brand-brown/5 w-full md:w-auto justify-center">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus className="w-4 h-4" /></button>
                <span className="font-serif font-bold text-lg min-w-[20px] text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}><Plus className="w-4 h-4" /></button>
              </div>
              <button className="bg-brand-accent text-brand-brown w-full md:flex-1 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-brand-brown hover:text-white transition-all duration-500 shadow-lg shadow-brand-accent/20">
                Add to Cart — ${(item.price * quantity).toFixed(2)}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
