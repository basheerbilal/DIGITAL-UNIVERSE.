import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, CheckCircle2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

export const CartNotification = () => {
  const { lastAdded, setLastAdded } = useCart();

  return (
    <AnimatePresence>
      {lastAdded && (
        <motion.div
          initial={{ opacity: 0, x: 100, y: 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          className="fixed top-24 right-4 z-[100] w-full max-w-sm"
        >
          <div className="bg-black text-white rounded-3xl border-4 border-brand-yellow shadow-2xl p-6 relative overflow-hidden group">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <ShoppingBag size={80} className="-rotate-12" />
            </div>

            <div className="relative z-10 flex items-start space-x-4">
              <div className="bg-brand-yellow rounded-2xl p-3 shrink-0">
                <CheckCircle2 size={24} className="text-black" />
              </div>
              
              <div className="flex-1 space-y-1">
                <h4 className="text-sm font-black uppercase italic tracking-tighter text-brand-yellow">Asset Secured</h4>
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest leading-tight">
                  <span className="text-white font-black">{lastAdded.quantity}x</span> {lastAdded.product.name}
                </p>
                <div className="pt-3 flex items-center space-x-4">
                  <Link 
                    to="/cart" 
                    onClick={() => setLastAdded(null)}
                    className="text-[10px] font-black uppercase tracking-widest bg-white text-black px-4 py-2 rounded-xl hover:bg-brand-yellow transition-colors"
                  >
                    View Bag
                  </Link>
                  <button 
                    onClick={() => setLastAdded(null)}
                    className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white"
                  >
                    Continue
                  </button>
                </div>
              </div>

              <button 
                onClick={() => setLastAdded(null)}
                className="text-white/20 hover:text-white p-1"
              >
                <X size={16} />
              </button>
            </div>

            {/* Progress Bar */}
            <motion.div 
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 3, ease: "linear" }}
              className="absolute bottom-0 left-0 h-1 bg-brand-yellow/30"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
