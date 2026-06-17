import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../../types';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link to={`/category/${category.id}`} className="block group">
      <div className="relative overflow-hidden rounded-sm aspect-[16/9] bg-zinc-900">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-12 flex flex-col justify-end">
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4 group-hover:text-brand-yellow transition-colors leading-none">
              {category.name}
            </h3>
            <div className="flex items-center text-[9px] font-black text-white/50 uppercase tracking-[0.4em] group-hover:text-white transition-colors">
              <span>View Data</span>
              <ChevronRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>
      </div>
    </Link>
  );
};
