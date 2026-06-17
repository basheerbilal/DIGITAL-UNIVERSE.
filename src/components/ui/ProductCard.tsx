import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../../types';
import { formatPrice, cn } from '../../lib/utils';
import { useCart } from '../../context/CartContext';
import { useCompare } from '../../context/CompareContext';
import { useWishlist } from '../../context/WishlistContext';
import { motion } from 'motion/react';
import { QuickViewModal } from './QuickViewModal';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { addToCompare, removeFromCompare, isComparing } = useCompare();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [isQuickViewOpen, setIsQuickViewOpen] = React.useState(false);

  return (
    <>
      <div
        className="group bg-white border-[3px] border-brand-yellow rounded-2xl overflow-hidden shadow-lg transition-all hover:shadow-2xl flex flex-col h-full relative"
      >
        {/* Compare & Wishlist Toggles */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
          <button
            onClick={() => isComparing(product.id) ? removeFromCompare(product.id) : addToCompare(product)}
            className={cn(
              "px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest transition-all border-2 flex items-center justify-center",
              isComparing(product.id) 
                ? "bg-black text-white border-black" 
                : "bg-white/80 text-black border-brand-yellow hover:bg-brand-yellow"
            )}
          >
            {isComparing(product.id) ? 'Selected' : 'Compare'}
          </button>
          
          <button
            onClick={() => toggleWishlist(product)}
            className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center transition-all border-2 shadow-sm",
              isInWishlist(product.id)
                ? "bg-brand-red text-white border-brand-red"
                : "bg-white/80 text-gray-400 border-gray-100 hover:text-brand-red hover:border-brand-red"
            )}
          >
            <Heart size={14} fill={isInWishlist(product.id) ? "currentColor" : "none"} strokeWidth={3} />
          </button>
        </div>

        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-white p-4 sm:p-6">
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </Link>
          
          {/* Sale Badge */}
          {(product.isFlashSale || product.originalPrice) && (
            <div className="absolute top-2 right-2 flex flex-col gap-1 z-10">
              <div className="bg-brand-yellow text-black text-[10px] sm:text-xs font-black w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center uppercase shadow-md border-2 border-white leading-none text-center transform -rotate-12 group-hover:rotate-0 transition-transform">
                SALE!
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3 sm:p-5 flex flex-col flex-1 text-center bg-white justify-between">
          <div className="space-y-4">
            <Link to={`/product/${product.id}`} className="block">
              <h3 className="text-[12px] sm:text-[14px] font-bold text-black hover:text-brand-red transition-colors line-clamp-2 leading-tight uppercase px-1">
                {product.name} | Amoled Display | GPS
              </h3>
            </Link>

            {/* Pricing - Retail Style */}
            <div className="flex items-center justify-center gap-3">
              {product.originalPrice && (
                <span className="text-gray-400 line-through text-[10px] sm:text-[12px] font-bold">
                  Rs {product.originalPrice.toLocaleString()}
                </span>
              )}
              <span className="text-brand-red font-black text-base sm:text-lg">
                Rs {product.price.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Buttons - Yellow Style */}
          <div className="mt-5 space-y-2">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => addToCart(product)}
              className="w-full bg-brand-yellow text-black h-10 sm:h-12 rounded-lg font-black text-[10px] sm:text-[12px] uppercase tracking-wider border-b-4 border-black/10 active:border-b-0 active:translate-y-1 transition-all hover:bg-black hover:text-white"
            >
              Add to cart
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsQuickViewOpen(true);
              }}
              className="w-full bg-brand-yellow text-black h-10 sm:h-12 rounded-lg font-black text-[10px] sm:text-[12px] uppercase tracking-wider border-b-4 border-black/10 active:border-b-0 active:translate-y-1 transition-all hover:bg-brand-red hover:text-white"
            >
              Buy Now
            </motion.button>
          </div>
        </div>
      </div>

      <QuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
};
