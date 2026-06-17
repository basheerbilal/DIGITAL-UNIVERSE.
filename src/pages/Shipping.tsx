import React from 'react';
import { motion } from 'motion/react';
import { Truck, Globe, MapPin, Package } from 'lucide-react';

export const Shipping = () => {
  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <div className="bg-black py-24 sm:py-32 px-4 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,#f4c400,transparent_50%)]" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-brand-yellow font-black uppercase tracking-[0.4em] text-xs">Logistics Network</span>
            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black text-white italic tracking-tighter uppercase leading-none">
              Express <br /> <span className="text-brand-yellow">Delivery</span>
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-16 sm:-mt-24 relative z-20">
        <div className="bg-white rounded-[40px] border-4 border-brand-yellow p-8 sm:p-16 shadow-2xl space-y-16">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <section className="space-y-6">
               <div className="bg-black w-14 h-14 rounded-2xl flex items-center justify-center text-brand-yellow">
                  <Truck size={28} />
               </div>
               <h2 className="text-3xl font-black uppercase italic tracking-tighter">Timeline Matrix</h2>
               <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">
                 Our logistics infrastructure operates on a prioritized schedule. Once an order is authorized, fulfillment begins within 120 minutes.
               </p>
               <ul className="space-y-4 pt-4">
                  {[
                    { label: "Karachi Central", time: "24 Hours" },
                    { label: "Other Major Hubs", time: "2-3 Days" },
                    { label: "Peripheral Nodes", time: "4-5 Days" }
                  ].map((item, i) => (
                    <li key={i} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-black uppercase text-black italic">{item.label}</span>
                      <span className="text-[10px] font-black uppercase text-brand-yellow tracking-widest">{item.time}</span>
                    </li>
                  ))}
               </ul>
            </section>

            <section className="space-y-6">
               <div className="bg-black w-14 h-14 rounded-2xl flex items-center justify-center text-brand-yellow">
                  <Globe size={28} />
               </div>
               <h2 className="text-3xl font-black uppercase italic tracking-tighter">Network Reach</h2>
               <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">
                 We maintain consistent uplink with all major metropolitan hubs across Pakistan. Every shipment is tracked via live GPS telemetry.
               </p>
               <div className="bg-brand-yellow/5 p-6 rounded-[32px] border-2 border-brand-yellow/20 flex items-center space-x-6">
                  <div className="shrink-0">
                     <MapPin className="text-brand-yellow" size={32} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-black mb-1">Direct Node Access</h4>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Self-pickup terminals available in Karachi & Lahore.</p>
                  </div>
               </div>
            </section>
          </div>

          <section className="bg-black text-white p-12 rounded-[40px] border-4 border-brand-yellow relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
               <Package size={120} className="-rotate-12" />
            </div>
            <div className="relative z-10 space-y-6">
              <h3 className="text-4xl font-black uppercase italic tracking-tighter text-brand-yellow">Secure Packaging</h3>
              <p className="text-sm font-bold text-white/50 uppercase tracking-widest leading-loose max-w-xl">
                 Every asset is encapsulated in multi-layer protection protocols to survive kinetic shocks during transit. Our proprietary "Static-Guard" packaging ensures your sensors and circuits remain unaffected by electromagnetic interference.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                 <span className="bg-white/10 px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest">Shock Resistant</span>
                 <span className="bg-white/10 px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest">Moisture Sealed</span>
                 <span className="bg-white/10 px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest">Tamper Evident</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
