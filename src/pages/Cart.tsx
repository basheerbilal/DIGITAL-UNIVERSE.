import React from 'react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/utils';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8">
        <div className="bg-brand-yellow/10 w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto text-brand-yellow rotate-12">
          <ShoppingBag size={48} />
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-black tracking-tighter uppercase italic">Your Shopping Bag is Empty</h2>
          <p className="text-gray-400 max-w-sm mx-auto font-bold uppercase tracking-widest text-xs">Accessing inventory... No assets found. Let's upgrade your ecosystem.</p>
        </div>
        <Link
          to="/"
          className="inline-block bg-black text-white px-10 py-5 rounded-2xl font-black uppercase italic tracking-widest hover:bg-brand-yellow hover:text-black transition-all shadow-xl"
        >
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 pt-32 pb-24">
      <div className="space-y-4 mb-16">
        <span className="text-brand-red font-black uppercase tracking-widest text-[10px]">Ecosystem Assets</span>
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none italic">
          Shopping <br /> <span className="text-brand-yellow">Bag</span> <span className="text-2xl not-italic ml-4 text-gray-200">({totalItems} Units)</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <motion.div
              layout
              key={item.product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row items-center gap-8 p-8 bg-white rounded-3xl border-2 border-gray-100 shadow-sm hover:border-brand-yellow transition-all group"
            >
              <div className="w-32 h-32 bg-gray-50 rounded-2xl overflow-hidden shrink-0 border border-gray-100 p-4 group-hover:bg-brand-yellow/5 transition-colors">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-1 space-y-4 text-center sm:text-left">
                <div>
                  <p className="text-[9px] font-black text-brand-red uppercase tracking-widest mb-1">
                    {item.product.category.replace('-', ' ')}
                  </p>
                  <h3 className="text-xl font-black text-black uppercase italic truncate max-w-xs">
                    {item.product.name}
                  </h3>
                </div>
                <div className="flex items-center justify-center sm:justify-start">
                  <span className="text-xl font-black tracking-tight">Rs {item.product.price.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex flex-row items-center gap-6">
                <div className="flex items-center bg-gray-100 rounded-2xl p-1 border-2 border-transparent focus-within:border-brand-yellow transition-all">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="p-3 bg-white rounded-xl shadow-sm hover:bg-brand-red hover:text-white transition-all text-black disabled:opacity-30"
                    disabled={item.quantity <= 1}
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-12 text-center font-black text-lg">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-3 bg-white rounded-xl shadow-sm hover:bg-brand-yellow hover:text-black transition-all text-black"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="p-4 bg-gray-50 text-gray-300 hover:bg-brand-red hover:text-white rounded-2xl transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-black text-white rounded-[40px] p-10 space-y-10 sticky top-32 border-4 border-brand-yellow shadow-2xl">
            <h2 className="text-3xl font-black tracking-tighter uppercase italic leading-none">Order <br /> Summary</h2>
            
            <div className="space-y-6">
              <div className="flex justify-between text-[10px] font-black text-white/40 uppercase tracking-widest">
                <span>Subtotal ({totalItems} Units)</span>
                <span className="text-white">Rs {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[10px] font-black text-white/40 uppercase tracking-widest">
                <span>Network Protocol</span>
                <span className="text-brand-yellow">Express Free</span>
              </div>
              <div className="border-t border-white/10 pt-6 flex justify-between items-baseline">
                <span className="text-xs font-black text-white uppercase tracking-widest">Total Asset</span>
                <span className="text-3xl font-black text-brand-yellow tracking-tight italic">Rs {totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-4">
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-brand-yellow text-black py-6 rounded-2xl font-black uppercase italic tracking-widest text-sm hover:bg-white transition-all shadow-xl flex items-center justify-center space-x-3 group"
              >
                <span>Secure Checkout</span>
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
              <Link
                to="/"
                className="w-full text-center block text-[10px] font-black text-white/30 hover:text-brand-yellow uppercase tracking-widest transition-colors py-2"
              >
                Back to Inventory
              </Link>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-center space-x-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 brightness-200 grayscale opacity-30" alt="Visa" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6 brightness-200 grayscale opacity-30" alt="Mastercard" />
              <div className="text-[10px] font-black text-white/20 uppercase tracking-widest border-l border-white/10 pl-4">AES-256 SECURE</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
