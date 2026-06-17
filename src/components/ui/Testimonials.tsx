import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/mockData';

export const Testimonials = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-brand-red font-black uppercase tracking-[0.3em] text-[10px]"
            >
              Social Proof Index
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none"
            >
              Happy <br /><span className="text-brand-yellow">Clients</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="max-w-sm text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed"
          >
            Real feedback from our global network of tech operatives. Every transmission is verified for authenticity.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-gray-50 p-8 sm:p-10 rounded-[40px] border-2 border-transparent hover:border-brand-yellow transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 text-brand-yellow opacity-20 group-hover:opacity-100 transition-opacity" size={40} />
              
              <div className="space-y-6">
                <div className="flex gap-1 text-brand-yellow">
                  {[...Array(5)].map((_, index) => (
                    <Star 
                      key={index} 
                      size={14} 
                      fill={index < item.rating ? "currentColor" : "none"} 
                      className={index < item.rating ? "" : "text-gray-200"}
                    />
                  ))}
                </div>

                <p className="text-sm font-bold text-black uppercase tracking-tight leading-relaxed italic">
                  "{item.content}"
                </p>

                <div className="flex items-center space-x-4 pt-6 border-t border-gray-100">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-yellow p-0.5">
                    <img 
                      src={item.avatar} 
                      alt={item.name} 
                      className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest">{item.name}</h4>
                    <p className="text-[9px] font-black text-brand-red uppercase tracking-widest">{item.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-y-4 border-black py-12">
          {[
            { label: "Active Nodes", value: "24.5K+" },
            { label: "Positive Feedback", value: "99.2%" },
            { label: "Daily Transmissions", value: "850+" },
            { label: "Global Presence", value: "PK/UAE" },
          ].map((stat, i) => (
            <div key={i} className="text-center space-y-1">
              <p className="text-2xl sm:text-4xl font-black italic tracking-tighter uppercase">{stat.value}</p>
              <p className="text-[8px] sm:text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
