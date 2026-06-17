import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatPrice, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CreditCard, 
  Truck, 
  MapPin, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight,
  Lock, 
  ShieldCheck,
  ChevronRight,
  User,
  Phone
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Checkout = () => {
  const { cart, totalPrice, totalItems, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isOrdered, setIsOrdered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    email: '',
    confirmEmail: '',
    fullName: '',
    phone: '',
    address: '',
    city: 'Karachi',
    paymentMethod: 'cod'
  });
  const [emailError, setEmailError] = useState(false);

  if (cart.length === 0 && !isOrdered) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8">
        <div className="bg-brand-yellow/10 w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto text-brand-yellow rotate-12">
          <Truck size={48} />
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-black tracking-tighter uppercase italic">No Assets found for Deployment</h2>
          <p className="text-gray-400 max-w-sm mx-auto font-bold uppercase tracking-widest text-xs">Mission aborted. Inventory is currently empty.</p>
        </div>
        <Link
          to="/"
          className="inline-block bg-black text-white px-10 py-5 rounded-2xl font-black uppercase italic tracking-widest hover:bg-brand-yellow hover:text-black transition-all shadow-xl"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/profile');
      return;
    }

    setIsSubmitting(true);
    try {
      const token = await user.getIdToken();
      const orderData = {
        id: `WT-${Math.floor(Math.random() * 1000000)}`,
        total: totalPrice,
        status: 'Pending',
        items: cart.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          image: item.product.image
        })),
        shippingAddress: {
          fullName: formData.fullName,
          phoneNumber: formData.phone,
          street: formData.address,
          city: formData.city,
          state: 'Sindh', // Default for now
          zipCode: '75000', // Default for now
          type: 'Home',
          isDefault: true
        }
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      if (!response.ok) {
        throw new Error('Order creation rejected by server');
      }

      const savedOrder = await response.json();
      setOrderId(savedOrder.id);
      setIsOrdered(true);
      clearCart();
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Checkout failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isOrdered) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-12">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-brand-yellow w-32 h-32 rounded-[40px] flex items-center justify-center mx-auto text-black border-8 border-black shadow-2xl"
        >
          <CheckCircle2 size={64} strokeWidth={3} />
        </motion.div>
        
        <div className="space-y-4">
          <p className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px]">Mission Accomplished</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-tight">
            Order <br /> <span className="text-brand-yellow">Secured.</span>
          </h2>
          <p className="text-gray-400 max-w-md mx-auto font-bold uppercase tracking-widest text-[10px] leading-relaxed">
            Your shipment has been prioritized. Identification Code: <span className="text-black font-black">#{orderId || `WT-${(Math.random() * 1000000).toFixed(0)}`}</span>. Tracking data will be transmitted via SMS.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            to="/profile"
            className="w-full sm:w-auto bg-black text-brand-yellow px-10 py-6 rounded-2xl font-black uppercase italic tracking-widest text-xs hover:bg-brand-yellow hover:text-black transition-all shadow-xl"
          >
            Track Asset
          </Link>
          <Link
            to="/"
            className="w-full sm:w-auto bg-white text-black border-4 border-black px-10 py-6 rounded-2xl font-black uppercase italic tracking-widest text-xs hover:bg-black hover:text-white transition-all shadow-xl"
          >
            Continue Operations
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 pt-32 pb-24">
      <div className="flex items-center space-x-4 mb-16">
        <button 
          onClick={() => navigate('/cart')} 
          className="p-3 bg-gray-50 border-2 border-gray-100 rounded-xl hover:bg-black hover:text-white transition-all text-gray-400"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="space-y-1">
          <span className="text-brand-red font-black uppercase tracking-widest text-[10px]">Secure Deployment</span>
          <h1 className="text-4xl font-black tracking-tighter uppercase italic">Protocol: Checkout</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Sidebar Summary - Moved to First Position */}
        <div className="lg:col-span-5 lg:order-2">
           <div className="bg-black text-white rounded-[48px] border-4 border-brand-yellow shadow-2xl p-8 sm:p-12 space-y-10 sticky top-32">
              <div className="space-y-4">
                 <h2 className="text-3xl font-black tracking-tighter uppercase italic leading-none">Payload <br /> Inventory</h2>
                 <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">{totalItems} ACTIVE ASSETS</p>
              </div>

              <div className="space-y-6 max-h-80 overflow-y-auto pr-4 custom-scrollbar">
                 {cart.map((item) => (
                   <div key={item.product.id} className="flex items-center space-x-6 group">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl p-2 shrink-0 border border-white/10 group-hover:bg-brand-yellow group-hover:border-brand-yellow transition-all">
                         <img src={item.product.image} className="w-full h-full object-contain" alt="" />
                      </div>
                      <div className="flex-1 min-w-0">
                         <h4 className="text-[11px] font-black uppercase truncate italic tracking-tight">{item.product.name}</h4>
                         <p className="text-[10px] font-black text-brand-yellow uppercase tracking-widest">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-xs font-black italic">Rs {(item.product.price * item.quantity).toLocaleString()}</span>
                   </div>
                 ))}
              </div>

              <div className="space-y-6 border-t border-white/10 pt-10">
                 <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Sub-Total Assets</span>
                    <span className="font-black italic">Rs {totalPrice.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Logistics (Free)</span>
                    <span className="text-brand-yellow font-black italic">Rs 0</span>
                 </div>
                 <div className="pt-6 border-t-2 border-brand-yellow flex justify-between items-end">
                    <div>
                       <p className="text-[9px] font-black text-brand-red uppercase tracking-[0.3em] mb-1">Final Authorization</p>
                       <p className="text-[10px] font-black uppercase tracking-widest text-white/30 italic">All Taxes Included</p>
                    </div>
                    <span className="text-4xl font-black italic text-brand-yellow">Rs {totalPrice.toLocaleString()}</span>
                 </div>
              </div>

              <div className="bg-white/5 rounded-3xl p-6 flex items-center justify-between border border-white/10">
                 <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-brand-yellow">
                       <Lock size={18} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest">Secure Link</p>
                       <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">SSL Encrypted</p>
                    </div>
                 </div>
                 <ShieldCheck className="text-brand-yellow opacity-40" size={24} />
              </div>
           </div>
        </div>

        {/* Main Form - Moved to Second Position */}
        <div className="lg:col-span-7 lg:order-1 space-y-12">
          {/* Progress Nodes */}
          <div className="flex items-center space-x-4">
            {[
              { id: 1, label: 'Identity' },
              { id: 2, label: 'Logistics' },
              { id: 3, label: 'Payment' }
            ].map((s) => (
              <React.Fragment key={s.id}>
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs transition-all",
                    step >= s.id ? "bg-black text-brand-yellow" : "bg-gray-100 text-gray-400"
                  )}>
                    {s.id}
                  </div>
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-widest",
                    step >= s.id ? "text-black" : "text-gray-400"
                  )}>
                    {s.label}
                  </span>
                </div>
                {s.id < 3 && <div className="h-0.5 w-12 bg-gray-100 rounded-full" />}
              </React.Fragment>
            ))}
          </div>

          <form onSubmit={handleOrder} className="space-y-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="bg-gray-50 rounded-[40px] p-8 sm:p-12 border-2 border-gray-100 space-y-8">
                    <h3 className="text-xl font-black uppercase italic tracking-tighter flex items-center gap-3">
                      <User className="text-brand-yellow" size={24} />
                      Primary Operator Info
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Full Designation</label>
                        <input 
                          type="text" 
                          required
                          placeholder="ENTER FULL NAME"
                          className="w-full bg-white border-2 border-white rounded-2xl p-5 text-sm font-bold uppercase tracking-tight focus:border-brand-yellow outline-none transition-all placeholder:text-gray-200"
                          value={formData.fullName}
                          onChange={e => setFormData({...formData, fullName: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Comm Link (Phone)</label>
                        <input 
                          type="tel" 
                          required
                          placeholder="+92 XXX XXXXXXX"
                          className="w-full bg-white border-2 border-white rounded-2xl p-5 text-sm font-bold uppercase tracking-tight focus:border-brand-yellow outline-none transition-all placeholder:text-gray-200"
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Terminal</label>
                        <input 
                          type="email" 
                          required
                          placeholder="OPERATOR@DIGITALUNIVERSE.PK"
                          className={cn(
                            "w-full bg-white border-2 rounded-2xl p-5 text-sm font-bold uppercase tracking-tight focus:border-brand-yellow outline-none transition-all placeholder:text-gray-200",
                            emailError ? "border-brand-red" : "border-white"
                          )}
                          value={formData.email}
                          onChange={e => {
                            setFormData({...formData, email: e.target.value});
                            setEmailError(false);
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Confirm Email Terminal</label>
                        <input 
                          type="email" 
                          required
                          placeholder="RE-ENTER EMAIL"
                          className={cn(
                            "w-full bg-white border-2 rounded-2xl p-5 text-sm font-bold uppercase tracking-tight focus:border-brand-yellow outline-none transition-all placeholder:text-gray-200",
                            emailError ? "border-brand-red" : "border-white"
                          )}
                          value={formData.confirmEmail}
                          onChange={e => {
                            setFormData({...formData, confirmEmail: e.target.value});
                            setEmailError(false);
                          }}
                        />
                      </div>
                      {emailError && (
                        <div className="md:col-span-2">
                          <p className="text-[10px] font-black text-brand-red uppercase tracking-widest ml-1 animate-pulse">
                            Negative Match. Email terminal addresses do not align.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => {
                      if (formData.email.toLowerCase() !== formData.confirmEmail.toLowerCase()) {
                        setEmailError(true);
                        return;
                      }
                      setStep(2);
                    }}
                    className="w-full sm:w-auto bg-black text-brand-yellow px-12 py-6 rounded-2xl font-black uppercase italic tracking-widest text-xs hover:bg-brand-red transition-all shadow-xl flex items-center justify-center gap-4"
                  >
                    <span>Proceed to Logistics</span>
                    <ChevronRight size={18} />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="bg-gray-50 rounded-[40px] p-8 sm:p-12 border-2 border-gray-100 space-y-8">
                    <h3 className="text-xl font-black uppercase italic tracking-tighter flex items-center gap-3">
                      <Truck className="text-brand-yellow" size={24} />
                      Logistics Deployment
                    </h3>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Street Address / Node</label>
                        <input 
                          type="text" 
                          required
                          placeholder="HOUSE / STREET / BLOCK"
                          className="w-full bg-white border-2 border-white rounded-2xl p-5 text-sm font-bold uppercase tracking-tight focus:border-brand-yellow outline-none transition-all placeholder:text-gray-200"
                          value={formData.address}
                          onChange={e => setFormData({...formData, address: e.target.value})}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">City Hub</label>
                          <select 
                            className="w-full bg-white border-2 border-white rounded-2xl p-5 text-sm font-black uppercase tracking-widest focus:border-brand-yellow outline-none transition-all"
                            value={formData.city}
                            onChange={e => setFormData({...formData, city: e.target.value})}
                          >
                            <option>Karachi</option>
                            <option>Lahore</option>
                            <option>Islamabad</option>
                            <option>Faisalabad</option>
                            <option>Rawalpindi</option>
                            <option>Sialkot</option>
                            <option>Multan</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Shipping Protocol</label>
                          <div className="w-full bg-white border-2 border-brand-yellow/30 rounded-2xl p-5 text-[10px] font-black uppercase tracking-widest flex items-center justify-between">
                            <span>Standard</span>
                            <span className="text-brand-red">Express Free</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <button 
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 bg-white text-gray-400 border-2 border-gray-100 px-12 py-6 rounded-2xl font-black uppercase italic tracking-widest text-xs hover:border-black hover:text-black transition-all"
                    >
                      Step Back
                    </button>
                    <button 
                      type="button"
                      onClick={() => setStep(3)}
                      className="flex-1 bg-black text-brand-yellow px-12 py-6 rounded-2xl font-black uppercase italic tracking-widest text-xs hover:bg-brand-red transition-all shadow-xl flex items-center justify-center gap-4"
                    >
                      <span>Finalize Strategy</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="bg-gray-50 rounded-[40px] p-8 sm:p-12 border-2 border-gray-100 space-y-10">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-black uppercase italic tracking-tighter flex items-center gap-3">
                        <CreditCard className="text-brand-yellow" size={24} />
                        Payment Matrix
                      </h3>
                      <div className="px-4 py-2 border-2 border-brand-yellow rounded-xl bg-brand-yellow/5">
                        <Lock size={14} className="inline-block mr-2 text-brand-yellow" />
                        <span className="text-[9px] font-black uppercase tracking-widest">AES-256</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {['cod', 'online'].map((m) => (
                        <label 
                          key={m}
                          className={cn(
                            "flex items-center justify-between p-8 rounded-3xl border-4 transition-all cursor-pointer group",
                            formData.paymentMethod === m ? "bg-black border-brand-yellow text-white shadow-2xl" : "bg-white border-white text-gray-400 hover:border-gray-200"
                          )}
                        >
                          <div className="flex items-center space-x-6">
                            <div className={cn(
                              "w-6 h-6 rounded-lg border-4 flex items-center justify-center",
                              formData.paymentMethod === m ? "border-brand-yellow bg-brand-yellow" : "border-gray-100"
                            )}>
                              {formData.paymentMethod === m && <CheckCircle2 size={12} className="text-black" />}
                            </div>
                            <div>
                               <p className="text-sm font-black uppercase italic tracking-widest">
                                 {m === 'cod' ? 'Cash on Delivery' : 'Secure Online Gateway'}
                               </p>
                               <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">
                                 {m === 'cod' ? 'Zero Upfront Transmission' : 'Encrypted Card Processing'}
                               </p>
                            </div>
                          </div>
                          {m === 'online' && (
                             <div className="flex space-x-2 grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                               <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-3" alt="Visa" />
                               <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4" alt="Mastercard" />
                             </div>
                          )}
                        </label>
                      ))}
                    </div>

                    <div className="p-6 bg-brand-red/5 border-2 border-brand-red/10 rounded-2xl flex items-start space-x-4">
                       <ShieldCheck className="text-brand-red shrink-0" size={20} />
                       <p className="text-[9px] font-bold text-brand-red uppercase tracking-widest leading-relaxed">
                         By finalizing this deployment, you authorize DIGITAL UNIVERSE to execute this transaction according to established commerce protocols.
                       </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6">
                    <button 
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex-1 bg-white text-gray-400 border-2 border-gray-100 px-12 py-6 rounded-2xl font-black uppercase italic tracking-widest text-xs hover:border-black hover:text-black transition-all"
                    >
                      Edit Strategy
                    </button>
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-brand-yellow text-black px-12 py-6 rounded-2xl font-black uppercase italic tracking-widest text-xs hover:bg-black hover:text-brand-yellow transition-all shadow-xl flex items-center justify-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <span>Authorize Order</span>
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

      </div>
    </div>
  );
};
