import React from 'react';
import { motion } from 'motion/react';

export const AnnouncementBar = () => {
  return (
    <div className="bg-brand-red text-white py-2.5 px-4 text-center overflow-hidden relative">
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-[10px] sm:text-[11px] font-black uppercase tracking-widest italic"
      >
        Note: 4% Tax will be applied to the every COD parcel on behalf of Govt 2025 budget rules.
      </motion.p>
      
      {/* Subtle shine effect */}
      <motion.div
        animate={{
          x: ['-100%', '200%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 2
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
      />
    </div>
  );
};
