import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=1920",
    title: "Upgrade Your Lifestyle",
    subtitle: "Premium Smart Watches",
    description: "Experience the next generation of wearables with advanced health tracking and seamless connectivity.",
    buttonText: "Shop Now",
    link: "/category/smart-watches",
    color: "bg-brand-yellow"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=1920",
    title: "Pure Sound Experience",
    subtitle: "Elite Wireless Earbuds",
    description: "Immerse yourself in high-fidelity audio with active noise cancellation and 40-hour battery life.",
    buttonText: "Listen Now",
    link: "/category/earbuds",
    color: "bg-black"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1920",
    title: "Uninterrupted Beats",
    subtitle: "Pro Series Headphones",
    description: "Studio-quality sound meets all-day comfort. Engineered for those who demand the best.",
    buttonText: "Discover More",
    link: "/category/headphones",
    color: "bg-brand-red"
  }
];

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full overflow-hidden bg-gray-100">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="absolute inset-0 w-full h-full"
        >
          <div className={`relative w-full h-full ${slides[currentSlide].color} flex items-center`}>
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <img
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="w-full h-full object-cover opacity-20"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
              <div className="max-w-2xl space-y-4 sm:space-y-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className={`inline-block px-4 py-1 text-[10px] font-black uppercase tracking-widest ${
                    slides[currentSlide].color === 'bg-white' || slides[currentSlide].color === 'bg-brand-yellow' 
                    ? 'bg-black text-white' 
                    : 'bg-white text-black'
                  }`}
                >
                  {slides[currentSlide].subtitle}
                </motion.div>
                
                <motion.h2
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className={`text-4xl sm:text-6xl lg:text-7xl font-black leading-none uppercase tracking-tighter ${
                    slides[currentSlide].color === 'bg-black' ? 'text-brand-yellow' : 'text-black'
                  }`}
                >
                  {slides[currentSlide].title.split(' ').map((word, i) => (
                    <React.Fragment key={i}>
                      {word === 'Lifestyle' || word === 'Sound' || word === 'Beats' ? (
                        <span className="text-brand-red italic">{word}</span>
                      ) : (
                        word
                      )}{' '}
                      {i === 1 && <br />}
                    </React.Fragment>
                  ))}
                </motion.h2>

                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className={`text-sm sm:text-base font-bold max-w-md ${
                    slides[currentSlide].color === 'bg-black' ? 'text-white/60' : 'text-black/60'
                  } uppercase tracking-widest leading-relaxed`}
                >
                  {slides[currentSlide].description}
                </motion.p>
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="pt-4"
                >
                  <Link
                    to={slides[currentSlide].link}
                    className={`inline-block px-10 py-5 font-black uppercase tracking-widest text-xs sm:text-sm transition-all shadow-xl ${
                      slides[currentSlide].color === 'bg-black' 
                      ? 'bg-brand-yellow text-black hover:bg-brand-red hover:text-white' 
                      : 'bg-black text-white hover:bg-brand-yellow hover:text-black'
                    }`}
                  >
                    {slides[currentSlide].buttonText}
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows */}
      <div className="absolute inset-0 flex items-center justify-between px-4 z-10 pointer-events-none">
        <button
          onClick={prevSlide}
          className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-black transition-all pointer-events-auto"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-black transition-all pointer-events-auto"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentSlide ? 1 : -1);
              setCurrentSlide(index);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentSlide === index ? 'w-8 bg-brand-yellow' : 'bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
