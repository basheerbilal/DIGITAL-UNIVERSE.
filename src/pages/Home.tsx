import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { products as mockProducts, categories as mockCategories } from '../data/mockData';
import { ProductCard } from '../components/ui/ProductCard';
import { CategoryCard } from '../components/ui/CategoryCard';
import { HeroSlider } from '../components/ui/HeroSlider';
import { CategoryIcons } from '../components/ui/CategoryIcons';
import { Testimonials } from '../components/ui/Testimonials';
import { ArrowRight, Truck, ShieldCheck, Headphones, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product, Category } from '../types';

export const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const prodRes = await fetch('/api/products');
        const catRes = await fetch('/api/categories');
        const fetchedProducts = prodRes.ok ? await prodRes.json() : [];
        const fetchedCategories = catRes.ok ? await catRes.json() : [];

        // If DB is empty, fallback to mocks (useful for initial setup)
        setProducts(fetchedProducts.length > 0 ? fetchedProducts : mockProducts);
        setCategories(fetchedCategories.length > 0 ? fetchedCategories : mockCategories);
      } catch (err) {
        console.error('Error fetching data from server:', err);
        setProducts(mockProducts);
        setCategories(mockCategories);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const flashSaleProducts = products.filter(p => p.isFlashSale);
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="pb-20 bg-white space-y-10 sm:space-y-16">
      <HeroSlider />
      <CategoryIcons />

      {/* Features Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-black p-4 sm:p-8 rounded-[32px] sm:rounded-[40px] shadow-2xl border-4 border-brand-yellow">
          {[
            { icon: <Truck className="text-black" size={20} />, title: "Fast Delivery", text: "Free Across PK" },
            { icon: <RefreshCw className="text-black" size={20} />, title: "Return Exchange", text: "7 Days Easy" },
            { icon: <Headphones className="text-black" size={20} />, title: "24/7 CSR", text: "Contact Us" },
            { icon: <ShieldCheck className="text-black" size={20} />, title: "Online Payment", text: "100% Secure" },
          ].map((item, i) => (
            <div key={i} className="flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left space-y-2 sm:space-y-0 p-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-yellow rounded-full flex items-center justify-center shrink-0 shadow-lg">
                {item.icon}
              </div>
              <div>
                <h4 className="font-black text-[10px] sm:text-xs uppercase text-white leading-tight">{item.title}</h4>
                <p className="text-[8px] sm:text-[9px] text-brand-yellow font-bold uppercase tracking-widest">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Flash Sale Header */}
      <div className="text-center pt-8">
        <h2 className="text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter uppercase italic leading-none">
          Flash <span className="text-brand-yellow">Sale</span>
        </h2>
      </div>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex justify-between items-end border-b-4 border-brand-yellow pb-4">
          <div className="space-y-1">
            <span className="text-brand-red font-black uppercase tracking-widest text-[10px]">Trending Now</span>
            <h3 className="text-2xl font-black tracking-tighter uppercase italic">Active Deals</h3>
          </div>
          <Link to="/category/smart-watches" className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-all">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {flashSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories (Moved to bottom or removed if not needed, keeping for variety) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex justify-between items-center border-b-2 border-gray-100 pb-4">
          <h2 className="text-2xl font-black uppercase tracking-tighter italic">Top Categories</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {categories.slice(0, 3).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      <Testimonials />

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex justify-between items-end border-b-2 border-gray-100 pb-6">
          <div className="space-y-1">
            <span className="text-brand-red font-black uppercase tracking-widest text-[10px]">New Arrival</span>
            <h2 className="text-4xl font-black tracking-tighter uppercase">Most Popular</h2>
          </div>
          <Link to="/category/all" className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black border-b-2 border-transparent hover:border-black transition-all">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
