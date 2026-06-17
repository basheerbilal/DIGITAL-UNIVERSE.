import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products as mockProducts } from '../data/mockData';
import { Product } from '../types';
import { formatPrice, cn } from '../lib/utils';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Star, Shield, Truck, RefreshCw, ShoppingCart, ArrowLeft, Plus, Minus, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { ProductCard } from '../components/ui/ProductCard';
import { Reviews } from '../components/Product/Reviews';

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [openAccordion, setOpenAccordion] = useState<'specs' | 'desc' | null>('specs');
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProduct = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const prodRes = await fetch('/api/products');
        if (prodRes.ok) {
          const allProducts = await prodRes.json() as Product[];
          const prodData = allProducts.find(p => p.id === id);
          if (prodData) {
            setProduct(prodData);
            const related = allProducts
              .filter(p => p.category === prodData.category && p.id !== id)
              .slice(0, 4);
            setRelatedProducts(related);
          } else {
            const mockProd = mockProducts.find(p => p.id === id);
            setProduct(mockProd);
            if (mockProd) {
              setRelatedProducts(mockProducts.filter(p => p.category === mockProd.category && p.id !== id).slice(0, 4));
            }
          }
        } else {
          const mockProd = mockProducts.find(p => p.id === id);
          setProduct(mockProd);
          if (mockProd) {
            setRelatedProducts(mockProducts.filter(p => p.category === mockProd.category && p.id !== id).slice(0, 4));
          }
        }
      } catch (err) {
        console.error('Error fetching product from backend:', err);
        const mockProd = mockProducts.find(p => p.id === id);
        setProduct(mockProd);
        if (mockProd) {
          setRelatedProducts(mockProducts.filter(p => p.category === mockProd.category && p.id !== id).slice(0, 4));
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-yellow border-t-black rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-black uppercase tracking-tighter">Product Not Found</h2>
        <button onClick={() => navigate('/')} className="mt-8 text-brand-yellow font-bold uppercase tracking-widest text-sm hover:text-brand-red transition-colors">Return Home</button>
      </div>
    );
  }

  const relatedProductsList = relatedProducts;

  return (
    <div className="pb-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-sm font-bold text-gray-500 hover:text-black uppercase tracking-widest group"
        >
          <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-2 transition-transform" />
          Back to list
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="aspect-square bg-gray-50 rounded-[3rem] overflow-hidden border border-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

            {/* Product Info */}
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex items-center space-x-6">
                <span className="text-brand-red font-black uppercase tracking-widest text-[10px]">
                  {product.category.replace('-', ' ')}
                </span>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={cn(i < Math.floor(product.rating) ? "text-brand-yellow fill-current" : "text-gray-200")} />
                  ))}
                  <span className="text-xs font-black text-black ml-2">{product.rating}</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-black leading-tight uppercase">
                {product.name} | Amoled Display | GPS
              </h1>
            </div>

            <div className="flex items-baseline space-x-6">
              <span className="text-4xl font-black text-brand-red tracking-tight">Rs {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-2xl text-gray-300 line-through font-bold">
                  Rs {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-8 pt-10 border-t border-black/10">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-8">
                <div className="flex items-center bg-gray-100 rounded-xl p-2 border border-gray-200">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-black hover:text-white rounded-lg transition-all text-black"
                  >
                    <Minus size={20} />
                  </button>
                  <span className="w-12 text-center text-2xl font-black">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-black hover:text-white rounded-lg transition-all text-black"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <div className="flex-1 flex gap-4">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => addToCart(product, quantity)}
                    className="flex-1 bg-brand-yellow text-black px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-black hover:text-white transition-all shadow-lg flex items-center justify-center space-x-3"
                  >
                    <ShoppingCart size={20} />
                    <span>Add to cart</span>
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      addToCart(product, quantity);
                      navigate('/cart');
                    }}
                    className="flex-1 bg-black text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-brand-red transition-all shadow-lg flex items-center justify-center space-x-3"
                  >
                    <span>Buy Now</span>
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleWishlist(product)}
                    className={cn(
                      "p-4 rounded-xl transition-all shadow-lg border-2 flex items-center justify-center",
                      isInWishlist(product.id)
                        ? "bg-brand-red text-white border-brand-red"
                        : "bg-white text-gray-400 border-gray-100 hover:text-brand-red hover:border-brand-red"
                    )}
                    aria-label={isInWishlist(product.id) ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart size={24} fill={isInWishlist(product.id) ? "currentColor" : "none"} strokeWidth={3} />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Product Accordions */}
            <div className="space-y-1 pt-8">
              {/* Tech Specification Accordion */}
              <div className="border-b border-gray-100">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'specs' ? null : 'specs')}
                  className="w-full bg-brand-yellow text-black flex items-center justify-between p-4 font-bold text-lg"
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ rotate: openAccordion === 'specs' ? 0 : -90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Plus size={18} />
                    </motion.div>
                    <span>Tech Specification</span>
                  </div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openAccordion === 'specs' ? 'auto' : 0, opacity: openAccordion === 'specs' ? 1 : 0 }}
                  className="overflow-hidden bg-white"
                >
                  <div className="p-4 border-x border-gray-100">
                    <table className="w-full text-left text-sm border-collapse">
                      <tbody>
                        {Object.entries(product.specs || {}).map(([key, value], idx) => (
                          <tr key={key} className={cn("border-b border-gray-100 last:border-0", idx % 2 === 0 ? "bg-white" : "bg-gray-50")}>
                            <td className="p-3 font-bold text-gray-500 w-1/3 border-r border-gray-100">{key}</td>
                            <td className="p-3 text-gray-800 font-medium">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              </div>

              {/* Description Accordion */}
              <div className="border-b border-gray-100">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'desc' ? null : 'desc')}
                  className="w-full bg-brand-yellow text-black flex items-center justify-between p-4 font-bold text-lg"
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ rotate: openAccordion === 'desc' ? 0 : -90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Plus size={18} />
                    </motion.div>
                    <span>Description</span>
                  </div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openAccordion === 'desc' ? 'auto' : 0, opacity: openAccordion === 'desc' ? 1 : 0 }}
                  className="overflow-hidden bg-white"
                >
                  <div className="p-6 text-gray-600 leading-relaxed font-medium border-x border-gray-100">
                    {product.description}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-8 pt-12 border-t border-gray-100">
              <div className="space-y-3 text-center">
                <Shield size={24} className="mx-auto text-brand-yellow" />
                <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">Warranty <br /> Included</p>
              </div>
              <div className="space-y-3 text-center">
                <Truck size={24} className="mx-auto text-brand-yellow" />
                <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">Express <br /> Shipping</p>
              </div>
              <div className="space-y-3 text-center">
                <RefreshCw size={24} className="mx-auto text-brand-yellow" />
                <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">7 Days <br /> Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <Reviews productId={product.id} />
      </div>

      {/* Related Products */}
      {relatedProductsList.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 mt-24 mb-24 space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-black tracking-tighter uppercase leading-none">Related <span className="text-brand-yellow">products</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProductsList.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
