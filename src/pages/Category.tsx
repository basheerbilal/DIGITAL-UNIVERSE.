import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { products as mockProducts, categories as mockCategories } from '../data/mockData';
import { ProductCard } from '../components/ui/ProductCard';
import { motion } from 'motion/react';
import { Product, Category as CategoryType } from '../types';

export const Category = () => {
  const { id } = useParams<{ id: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<CategoryType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const prodRes = await fetch('/api/products');
        const catRes = await fetch('/api/categories');
        const allProducts = prodRes.ok ? await prodRes.json() : [];
        const allCategories = catRes.ok ? await catRes.json() : [];

        // Fetch specific category if not 'all'
        if (id && id !== 'all') {
          const foundCat = allCategories.find((c: any) => c.id === id);
          if (foundCat) {
            setCategory(foundCat as CategoryType);
          } else {
            // Fallback to mock for category info
            setCategory(mockCategories.find(c => c.id === id) || null);
          }

          const filtered = allProducts.filter((p: any) => p.category === id);
          setProducts(filtered.length > 0 ? filtered : mockProducts.filter(p => p.category === id));
        } else {
          setCategory(null); // 'All Products' case
          setProducts(allProducts.length > 0 ? allProducts : mockProducts);
        }
      } catch (err) {
        console.error('Error fetching categories/products:', err);
        setProducts(id === 'all' ? mockProducts : mockProducts.filter(p => p.category === id));
        setCategory(mockCategories.find(c => c.id === id) || null);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const filteredProducts = products;

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center bg-black overflow-hidden mb-16">
        <div className="absolute inset-0 opacity-50">
          <img
            src={category?.image || "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=1920"}
            alt={category?.name || "All Products"}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 w-full">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="space-y-4"
          >
            <span className="text-brand-yellow font-bold uppercase tracking-[0.3em] text-xs">Collection</span>
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
              {category?.name || "All Tech Products"}
            </h1>
            <p className="text-gray-300 font-medium max-w-xl">
              Explore our premium range of {category?.name?.toLowerCase() || "tech gadgets"} curated for high performance and style.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Filters bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-24 gap-8 bg-gray-50 p-10 rounded-[40px] border-2 border-gray-100">
          <div className="flex items-center space-x-12 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
            <button className="text-brand-yellow border-b-2 border-brand-yellow pb-2">Full Roster</button>
            <button className="hover:text-black transition-colors">Trending</button>
            <button className="hover:text-black transition-colors">Price Delta: Asc</button>
            <button className="hover:text-black transition-colors">Price Delta: Dsc</button>
          </div>
          <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">
            IDENTIFIED: {filteredProducts.length} UNITS
          </p>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 gap-y-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center space-y-4 bg-gray-50 rounded-[3rem]">
            <h3 className="text-2xl font-black uppercase tracking-tighter">No products found</h3>
            <p className="text-gray-500 font-medium">We're updating our collection. Stay tuned!</p>
          </div>
        )}
      </div>
    </div>
  );
};
