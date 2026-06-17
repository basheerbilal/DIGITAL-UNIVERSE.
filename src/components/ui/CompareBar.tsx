import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowLeftRight, ChevronRight, ChevronLeft } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { useCart } from '../../context/CartContext';

export const CompareBar = () => {
  const { compareList, removeFromCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (compareList.length === 0) return null;

  return (
    <>
      {/* Floating Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 z-[55] px-4 pb-4 pointer-events-none"
      >
        <div className="max-w-3xl mx-auto bg-black text-white p-4 rounded-2xl shadow-2xl border-2 border-brand-yellow pointer-events-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
            {compareList.map(product => (
              <div key={product.id} className="relative shrink-0 group">
                <img src={product.image} alt="" className="w-12 h-12 rounded-lg border border-white/20 bg-white p-1 object-contain" />
                <button
                  onClick={() => removeFromCompare(product.id)}
                  className="absolute -top-2 -right-2 bg-brand-red text-white rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={10} />
                </button>
              </div>
            ))}
            {compareList.length < 4 && (
              <div className="w-12 h-12 rounded-lg border-2 border-dashed border-white/20 flex items-center justify-center text-white/20">
                <span className="text-xl">+</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-brand-yellow">Compare Mode</p>
              <p className="text-[9px] text-white/50">{compareList.length} Items Selected</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              disabled={compareList.length < 2}
              className="bg-brand-yellow text-black px-6 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-brand-red hover:text-white transition-all disabled:opacity-50 disabled:grayscale"
            >
              Compare Now
            </button>
            <button onClick={clearCompare} className="text-white/40 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Comparison Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b-4 border-brand-yellow flex justify-between items-center bg-black text-white">
                <div className="flex items-center gap-4">
                  <ArrowLeftRight className="text-brand-yellow" size={28} />
                  <h2 className="text-xl font-black uppercase tracking-tighter italic">Comparison <span className="text-brand-yellow">Matrix</span></h2>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="hover:text-brand-yellow transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="p-6 border-r border-gray-100 min-w-[200px]">Specifications</th>
                      {compareList.map(product => (
                        <th key={product.id} className="p-6 text-center border-r border-gray-100 last:border-0">
                          <div className="space-y-4">
                            <img src={product.image} alt="" className="w-24 h-24 mx-auto object-contain bg-white rounded-xl shadow-sm p-2" />
                            <h3 className="text-xs font-black uppercase leading-tight line-clamp-2">{product.name}</h3>
                            <p className="text-brand-red font-black">Rs {product.price.toLocaleString()}</p>
                            <button
                              onClick={() => addToCart(product)}
                              className="bg-brand-yellow text-black px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-brand-red hover:text-white transition-all"
                            >
                              Add to cart
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {Object.keys(compareList[0]?.specs || {}).map((specKey) => (
                      <tr key={specKey} className="border-b border-gray-50 hover:bg-gray-50/50">
                        <td className="p-6 font-black uppercase text-[10px] text-gray-400 bg-gray-50/50 border-r border-gray-100">
                          {specKey}
                        </td>
                        {compareList.map(product => (
                          <td key={product.id} className="p-6 text-center font-bold text-gray-800 border-r border-gray-100 last:border-0 italic">
                            {product.specs?.[specKey] || '-'}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr>
                      <td className="p-6 font-black uppercase text-[10px] text-gray-400 bg-gray-50/50 border-r border-gray-100 italic">
                        Rating
                      </td>
                      {compareList.map(product => (
                        <td key={product.id} className="p-6 text-center border-r border-gray-100 last:border-0">
                          <div className="flex items-center justify-center gap-1 font-black">
                            <span className="text-brand-yellow text-lg">★</span>
                            <span>{product.rating}</span>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
