import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingCart, Shield, Truck, RefreshCw, CreditCard } from 'lucide-react';
import { Product } from '../../types';
import { formatPrice } from '../../lib/utils';
import { useCart } from '../../context/CartContext';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm cursor-pointer"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-4xl px-4 pointer-events-none"
          >
            <div className="bg-white border-[4px] border-brand-yellow rounded-3xl overflow-hidden pointer-events-auto max-h-[90vh] overflow-y-auto shadow-2xl">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black transition-colors z-10 bg-white rounded-full shadow-md"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image Section */}
                <div className="p-8 bg-gray-50 flex items-center justify-center">
                  <div className="relative aspect-square w-full">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                    {(product.isFlashSale || product.originalPrice) && (
                      <div className="absolute top-0 right-0">
                        <div className="bg-brand-yellow text-black text-xs font-black w-12 h-12 rounded-full flex items-center justify-center uppercase shadow-md border-2 border-white leading-none text-center">
                          SALE!
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 md:p-12 space-y-6 flex flex-col">
                  <div className="space-y-2">
                    <span className="text-brand-red font-black uppercase tracking-widest text-[10px]">
                      {product.category.replace('-', ' ')}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-black text-black leading-tight">
                      {product.name} | Amoled Display | GPS
                    </h2>
                  </div>

                  <div className="flex items-baseline space-x-4">
                    <span className="text-3xl font-black text-brand-red">
                      Rs {product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xl text-gray-300 line-through font-bold">
                        Rs {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed font-medium">
                    {product.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-100">
                    <div className="text-center space-y-1">
                      <Shield size={20} className="mx-auto text-brand-yellow" />
                      <p className="text-[9px] font-black uppercase text-gray-400">Warranty</p>
                    </div>
                    <div className="text-center space-y-1">
                      <Truck size={20} className="mx-auto text-brand-yellow" />
                      <p className="text-[9px] font-black uppercase text-gray-400">Express</p>
                    </div>
                    <div className="text-center space-y-1">
                      <RefreshCw size={20} className="mx-auto text-brand-yellow" />
                      <p className="text-[9px] font-black uppercase text-gray-400">7 Days</p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-6">
                    <button
                      onClick={() => {
                        addToCart(product);
                        onClose();
                      }}
                      className="w-full bg-brand-yellow text-black py-4 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-black hover:text-white transition-all shadow-lg flex items-center justify-center space-x-3"
                    >
                      <ShoppingCart size={18} />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      onClick={() => {
                        addToCart(product);
                        onClose();
                        navigate('/cart');
                      }}
                      className="w-full bg-brand-yellow text-black py-4 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-brand-red hover:text-white transition-all shadow-lg flex items-center justify-center space-x-3"
                    >
                      <CreditCard size={18} />
                      <span>Buy It Now</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
