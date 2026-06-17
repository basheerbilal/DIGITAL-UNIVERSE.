import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

export const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 2000);
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <div className="bg-black py-24 sm:py-32 px-4 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,#f4c400,transparent_50%)]" />
          <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,#f4c400,transparent_50%)] opacity-30" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <span className="text-brand-yellow font-black uppercase tracking-[0.6em] text-xs">Uplink Gateway</span>
            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black text-white italic tracking-tighter uppercase leading-none">
              Contact <br /> <span className="text-brand-yellow">Uplink</span>
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-16 sm:-mt-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Info Side */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-black text-white p-10 rounded-[48px] border-4 border-brand-yellow shadow-2xl space-y-12">
               <div>
                  <h2 className="text-3xl font-black uppercase italic tracking-tighter text-brand-yellow mb-4">Direct Nodes</h2>
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-relaxed">
                    Establish a direct encrypted connection with our support operatives.
                  </p>
               </div>

               <div className="space-y-8">
                  {[
                    { icon: Phone, label: "Voice Priority", value: "+92 300 1234567" },
                    { icon: Mail, label: "Digital Relay", value: "support@digitaluniverse.pk" },
                    { icon: MapPin, label: "Physical Node", value: "Digital Plaza, Karachi" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-6 group cursor-pointer">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow group-hover:text-black transition-all">
                        <item.icon size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-white/30 tracking-widest mb-1">{item.label}</p>
                        <p className="text-sm font-black uppercase tracking-tight">{item.value}</p>
                      </div>
                    </div>
                  ))}
               </div>

               <div className="pt-6 border-t border-white/10">
                  <div className="flex space-x-4">
                     <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
                     <p className="text-[9px] font-black uppercase tracking-widest text-brand-yellow">Uplink Status: System Online</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-3">
             <div className="bg-white p-8 sm:p-16 rounded-[48px] border-4 border-gray-100 shadow-2xl relative overflow-hidden h-full">
                {formState === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-6"
                  >
                    <div className="w-24 h-24 bg-brand-yellow rounded-full flex items-center justify-center text-black shadow-2xl shadow-brand-yellow/30">
                       <Send size={40} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black uppercase italic tracking-tighter">Transmission Sent</h3>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Our operatives will respond within 4 business hours.</p>
                    </div>
                    <button 
                      onClick={() => setFormState('idle')}
                      className="text-brand-yellow font-black uppercase text-xs tracking-widest border-b-2 border-brand-yellow hover:text-black hover:border-black transition-all pt-4"
                    >
                      New Transmission
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-10">Send Transmission</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Identity</label>
                          <input 
                            required
                            className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-5 text-sm font-black uppercase italic tracking-tight focus:border-brand-yellow outline-none transition-all" 
                            placeholder="OPERATOR NAME" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Uplink Address</label>
                          <input 
                            required
                            type="email"
                            className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-5 text-sm font-black uppercase italic tracking-tight focus:border-brand-yellow outline-none transition-all" 
                            placeholder="EMAIL_TAG@PROVIDER" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Subject Registry</label>
                        <select className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-5 text-xs font-black uppercase tracking-widest focus:border-brand-yellow outline-none transition-all">
                          <option>TECHNICAL SUPPORT</option>
                          <option>LOGISTICS QUERY</option>
                          <option>WARRANTY CLAIM</option>
                          <option>ENTERPRISE INQUIRY</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Payload Content</label>
                        <textarea 
                          required
                          rows={6}
                          className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-5 text-sm font-medium focus:border-brand-yellow outline-none transition-all resize-none" 
                          placeholder="Decrypt your message here..." 
                        />
                      </div>
                      <button 
                        disabled={formState === 'submitting'}
                        className="w-full bg-black text-brand-yellow py-6 rounded-2xl font-black uppercase italic tracking-widest text-sm hover:bg-brand-yellow hover:text-black transition-all shadow-xl flex items-center justify-center space-x-4 disabled:opacity-50"
                      >
                        {formState === 'submitting' ? (
                          <div className="w-5 h-5 border-2 border-brand-yellow border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>
                            <span>Authorize Transmission</span>
                            <Send size={20} />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};
