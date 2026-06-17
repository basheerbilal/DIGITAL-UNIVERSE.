import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ui/ProductCard';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export const Wishlist = () => {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8">
        <div className="bg-brand-red/10 w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto text-brand-red rotate-12">
          <Heart size={48} />
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-black tracking-tighter uppercase italic">Your Wishlist is Empty</h2>
          <p className="text-gray-400 max-w-sm mx-auto font-bold uppercase tracking-widest text-xs">Save items you love to find them here later.</p>
        </div>
        <Link
          to="/"
          className="inline-block bg-black text-white px-10 py-5 rounded-2xl font-black uppercase italic tracking-widest hover:bg-brand-yellow hover:text-black transition-all shadow-xl"
        >
          Explore Inventory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 pt-32 pb-24 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-4 border-black pb-8">
        <div className="space-y-2">
          <span className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px]">Saved Assets</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">
            Your <br /><span className="text-brand-yellow">Wishlist</span>
          </h1>
        </div>
        <div className="text-right">
          <p className="text-4xl font-black tracking-tighter">{wishlist.length}</p>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Items Prepared</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {wishlist.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
