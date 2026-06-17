import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X, Bluetooth, Watch, Headphones, Smartphone, ArrowRight, User, Heart, Sun, Moon } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { products } from '../../data/mockData';
import { Product } from '../../types';
import { AnnouncementBar } from './AnnouncementBar';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSuggestions([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSuggestionClick = (productId: string) => {
    navigate(`/product/${productId}`);
    setSearchQuery('');
    setSuggestions([]);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Smart Watches', path: '/category/smart-watches', icon: <Watch size={18} /> },
    { name: 'Earbuds', path: '/category/earbuds', icon: <Bluetooth size={18} /> },
    { name: 'Headphones', path: '/category/headphones', icon: <Headphones size={18} /> },
    { name: 'Accessories', path: '/category/accessories', icon: <Smartphone size={18} /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <AnnouncementBar />
      <div className="bg-brand-yellow px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center h-16 sm:h-20">
          {/* Mobile Menu Toggle */}
          <button
            className="p-2 text-black hover:bg-black/5 rounded-lg transition-all"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} strokeWidth={3} />}
          </button>

          {/* Centered Logo */}
          <Link to="/" className="flex items-center -ml-2">
            <div className="bg-black text-brand-yellow px-4 py-1.5 transform -skew-x-12 ring-2 ring-black">
              <span className="text-xl sm:text-2xl lg:text-3xl font-black italic tracking-tighter uppercase inline-block skew-x-12">
                DIGITAL <span className="bg-brand-yellow text-black px-1.5 ml-1 not-italic ring-1 ring-black">UNIVERSE.</span>
              </span>
            </div>
          </Link>

          {/* Cart & Wishlist Icons */}
          <div className="flex items-center space-x-1 sm:space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 text-black hover:bg-black/5 rounded-lg transition-all flex items-center justify-center cursor-pointer"
              title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle Dark Mode"
            >
              {theme === 'dark' ? <Sun size={24} strokeWidth={3} /> : <Moon size={24} strokeWidth={3} />}
            </button>

            <Link to="/profile" className="p-2 text-black hover:bg-black/5 rounded-lg transition-all hidden sm:block">
              <User size={24} strokeWidth={3} />
            </Link>
            <Link to="/wishlist" className="p-2 text-black hover:bg-black/5 rounded-lg transition-all relative">
              <Heart size={24} strokeWidth={3} />
              <AnimatePresence mode="popLayout">
                {wishlist.length > 0 && (
                  <motion.span
                    key={wishlist.length}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-lg"
                  >
                    {wishlist.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
            <Link to="/cart" className="p-2 text-black hover:bg-black/5 rounded-lg transition-all relative">
              <ShoppingCart size={24} strokeWidth={3} />
              <AnimatePresence mode="popLayout">
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-lg"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>
        </div>
      </div>

      {/* Search Bar & Desktop Nav - Below Brand Bar */}
      <div className="bg-white dark:bg-zinc-900 px-4 py-3 border-b-2 border-gray-100 dark:border-zinc-800 transition-colors duration-300 shadow-sm">
        <div className="max-w-xl mx-auto relative" ref={searchRef}>
          <div className="flex items-center bg-gray-50 dark:bg-zinc-800 border-2 border-gray-105 dark:border-zinc-700 rounded-lg focus-within:border-brand-yellow transition-all p-1 group">
            <div className="p-2 text-gray-400 group-focus-within:text-black dark:group-focus-within:text-white transition-colors">
              <Search size={18} strokeWidth={3} />
            </div>
            <input
              type="text"
              placeholder="SEARCH FOR PRODUCTS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none text-[11px] font-black text-black dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:ring-0 w-full uppercase tracking-widest pl-2"
            />
          </div>

          {/* Desktop Links (Hidden on Mobile) */}
          <div className="hidden lg:flex items-center space-x-6 mt-4 justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-[10px] font-black text-gray-400 dark:text-zinc-400 hover:text-black dark:hover:text-white uppercase tracking-widest transition-all"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Suggestions Dropdown */}
          <AnimatePresence>
            {suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 mt-4 bg-white dark:bg-zinc-900 border-2 border-brand-yellow rounded-xl shadow-2xl overflow-hidden z-[60]"
              >
                <div className="p-3 border-b border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-850">
                  <p className="text-[8px] font-black text-gray-400 dark:text-zinc-400 uppercase tracking-widest">Live Inventory Results</p>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {suggestions.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => handleSuggestionClick(product.id)}
                      className="w-full p-4 flex items-center gap-4 hover:bg-brand-yellow/5 dark:hover:bg-zinc-800 transition-colors text-left group border-b border-gray-50 dark:border-zinc-800 last:border-0"
                    >
                      <div className="w-12 h-12 bg-white dark:bg-zinc-800 shrink-0 overflow-hidden rounded-lg border border-gray-100 dark:border-zinc-700 p-1">
                        <img src={product.image} alt="" className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-black text-black dark:text-white uppercase truncate tracking-tight">{product.name}</p>
                        <p className="text-[10px] font-bold text-brand-red">Rs {product.price.toLocaleString()}</p>
                      </div>
                      <ArrowRight size={14} className="text-gray-300 group-hover:text-brand-yellow group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55] lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-xs bg-white dark:bg-zinc-900 text-black dark:text-white z-[60] lg:hidden shadow-2xl flex flex-col border-r dark:border-zinc-800 transition-colors duration-300"
            >
              <div className="p-6 bg-brand-yellow flex justify-between items-center text-black">
                <span className="font-black italic uppercase tracking-tighter text-black">Menu Navigation</span>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 text-black bg-white dark:bg-zinc-800 dark:text-white rounded-full">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 py-8 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-4 p-4 text-xs font-black text-gray-800 dark:text-zinc-200 hover:bg-brand-yellow hover:text-black dark:hover:text-black rounded-2xl transition-all uppercase tracking-widest shadow-sm hover:shadow-md border border-transparent hover:border-black/5"
                  >
                    <span className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-white dark:group-hover:bg-zinc-700">{link.icon}</span>
                    <span>{link.name}</span>
                  </Link>
                ))}
              </div>
              <div className="p-6 border-t border-gray-100 dark:border-zinc-800 mt-auto">
                <Link 
                  to="/profile" 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-3 p-4 bg-black dark:bg-zinc-800 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest justify-center italic border border-transparent dark:border-zinc-700"
                >
                  <User size={16} />
                  <span>Personal Account</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
