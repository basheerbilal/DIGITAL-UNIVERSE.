import React from 'react';
import { motion } from 'motion/react';
import { RefreshCw, ShieldCheck, HelpCircle, AlertCircle } from 'lucide-react';

export const Refund = () => {
  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <div className="bg-black py-24 sm:py-32 px-4 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,#f4c400,transparent_50%)]" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-brand-yellow font-black uppercase tracking-[0.4em] text-xs">Return Protocol</span>
            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black text-white italic tracking-tighter uppercase leading-none">
              Refund <br /> <span className="text-brand-yellow">Policy</span>
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-16 sm:-mt-24 relative z-20">
        <div className="bg-white rounded-[40px] border-4 border-brand-yellow p-8 sm:p-16 shadow-2xl space-y-16">
          
          <section className="space-y-8">
            <div className="flex items-center space-x-4">
              <div className="bg-black p-4 rounded-2xl">
                <RefreshCw className="text-brand-yellow" size={32} />
              </div>
              <h2 className="text-3xl font-black uppercase italic tracking-tighter">7-Day Technical Window</h2>
            </div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">
              We provide a 7-day technical verification window for all assets. If your hardware fails to synchronize or features operational anomalies within this timeframe, you are eligible for the return protocol.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: "Inspection", desc: "Returned assets undergo a rigorous 14-point technical inspection." },
              { icon: AlertCircle, title: "Condition", desc: "Hardware must be in factory state with all original components." },
              { icon: HelpCircle, title: "Support", desc: "Our tech-team remains active 24/7 for troubleshooting." }
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-[32px] border-2 border-gray-100 flex flex-col items-center text-center space-y-4">
                <item.icon className="text-brand-yellow" size={24} />
                <h3 className="text-xs font-black uppercase italic tracking-widest">{item.title}</h3>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <section className="bg-gray-50 p-10 rounded-[32px] border-2 border-dashed border-gray-200">
             <h3 className="text-xl font-black uppercase italic tracking-tighter mb-6">Return Logic</h3>
             <ul className="space-y-6">
                {[
                  "Refunds are processed within 72 hours of inspection approval.",
                  "Return shipping is covered if a hardware failure is verified.",
                  "Sale items are restricted to technical exchanges only.",
                  "Software license keys are non-refundable once activated."
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-black">{item}</p>
                  </li>
                ))}
             </ul>
          </section>

          <div className="text-center pt-8 space-y-4">
             <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 italic">Protocol Initiated? Access the portal:</p>
             <button className="bg-black text-brand-yellow px-12 py-6 rounded-2xl font-black uppercase italic tracking-widest text-xs hover:bg-brand-red hover:text-white transition-all shadow-xl">
               Initialize Return Request
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};
