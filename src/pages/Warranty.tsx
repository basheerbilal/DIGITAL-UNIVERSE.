import React from 'react';
import { motion } from 'motion/react';
import { Shield, Clock, CheckCircle2, ShieldAlert } from 'lucide-react';

export const Warranty = () => {
  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <div className="bg-black py-24 sm:py-32 px-4 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#f4c400,transparent_50%)]" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-brand-yellow font-black uppercase tracking-[0.4em] text-xs">Protection Protocol</span>
            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black text-white italic tracking-tighter uppercase leading-none">
              Warranty <br /> <span className="text-brand-yellow">Information</span>
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-16 sm:-mt-24 relative z-20">
        <div className="bg-white rounded-[40px] border-4 border-brand-yellow p-8 sm:p-16 shadow-2xl space-y-16">
          
          <section className="space-y-8">
            <div className="flex items-center space-x-4">
              <div className="bg-brand-yellow/10 p-4 rounded-2xl group flex items-center justify-center">
                <Shield className="text-brand-yellow" size={32} />
              </div>
              <h2 className="text-3xl font-black uppercase italic tracking-tighter">Standard Protection</h2>
            </div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs leading-relaxed">
              All digital assets deployed from the Digital Universe ecosystem are covered by a standard 12-month technical protection protocol. This covers manufacturing defects and structural failures under normal operating parameters.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-3xl border-2 border-gray-100 flex flex-col space-y-4">
              <Clock className="text-brand-yellow" size={24} />
              <h3 className="text-xl font-black uppercase italic tracking-tighter">Coverage Period</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-loose">
                Protection is active for 365 solar cycles from the date of initial acquisition. Extended protocols are available for specific enterprise-grade hardware.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-3xl border-2 border-gray-100 flex flex-col space-y-4">
              <CheckCircle2 className="text-brand-yellow" size={24} />
              <h3 className="text-xl font-black uppercase italic tracking-tighter">Replacement Policy</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-loose">
                Verified technical failures will result in an immediate asset replacement with a unit of identical or superior specifications.
              </p>
            </div>
          </div>

          <section className="bg-black text-white p-10 rounded-[32px] border-4 border-brand-yellow space-y-6">
            <div className="flex items-center space-x-3 text-brand-yellow">
              <ShieldAlert size={24} />
              <h3 className="text-sm font-black uppercase tracking-[0.2em]">Exclusion Registry</h3>
            </div>
            <ul className="space-y-4">
              {[
                "Unauthorized physical interventions or tampering.",
                "Exposure to extreme environmental conditions beyond IP ratings.",
                "Software modifications resulting in hardware instability.",
                "Accidental impact or kinetic damage."
              ].map((item, i) => (
                <li key={i} className="flex items-start space-x-4 text-[10px] font-black uppercase tracking-widest text-white/60">
                  <span className="text-brand-yellow shrink-0">0{i+1} /</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="text-center pt-8">
             <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">Need to initiate a claim?</p>
             <button className="bg-black text-brand-yellow px-12 py-5 rounded-2xl font-black uppercase italic tracking-widest text-xs hover:bg-brand-yellow hover:text-black transition-all shadow-xl">
               Contact Support Uplink
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};
