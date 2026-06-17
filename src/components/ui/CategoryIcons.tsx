import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Watch, Zap, Headphones, Smartphone, Speaker } from 'lucide-react';

const categoryItems = [
  { id: 'smart-watches', name: 'Smart Bands', icon: <Watch size={32} />, path: '/category/smart-watches' },
  { id: 'accessories', name: 'Power Banks', icon: <Zap size={32} />, path: '/category/accessories' },
  { id: 'earbuds', name: 'Neckband', icon: <Speaker size={32} />, path: '/category/earbuds' },
  { id: 'accessories-2', name: 'Mobile Covers', icon: <Smartphone size={32} />, path: '/category/accessories' },
  { id: 'headphones', name: 'Headphones', icon: <Headphones size={32} />, path: '/category/headphones' },
];

export const CategoryIcons = () => {
  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-6 sm:gap-12">
          {categoryItems.map((category) => (
            <Link 
              key={category.id} 
              to={category.path}
              className="group flex flex-col items-center space-y-4 min-w-[100px]"
            >
              <motion.div
                whileHover={{ y: -5, scale: 1.05 }}
                className="w-16 h-16 sm:w-20 sm:h-20 bg-brand-yellow rounded-full flex items-center justify-center text-black shadow-lg group-hover:bg-black group-hover:text-brand-yellow transition-colors duration-300 relative overflow-hidden"
              >
                {/* Subtle pulse effect */}
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                {category.icon}
              </motion.div>
              <span className="text-xs sm:text-[11px] font-black uppercase tracking-widest text-center group-hover:text-brand-red transition-colors">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
