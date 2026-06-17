import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User as UserIcon, 
  ShoppingBag, 
  MapPin, 
  Settings, 
  LogOut, 
  ChevronRight, 
  Package, 
  Clock, 
  CreditCard,
  Edit2,
  Trash2,
  Plus,
  Lock,
  AlertCircle,
  X as CloseIcon,
  CheckCircle2,
  Navigation,
  Truck,
  Shield
} from 'lucide-react';
import { mockUser } from '../data/mockData';
import { formatPrice, cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { MapPicker } from '../components/ui/MapPicker';
import { DeliveryTracker } from '../components/ui/DeliveryTracker';
import { Order, Address } from '../types';

type Tab = 'overview' | 'orders' | 'tracking' | 'addresses' | 'settings';

export const Profile = () => {
  const { user, loading, isSigningIn, signInWithGoogle, signInAsLocalAdmin, signOut, error } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab ] = useState<Tab>('overview');
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isOrdersLoading, setIsOrdersLoading] = useState(false);
  const [addressForm, setAddressForm] = useState({
    fullName: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phoneNumber: '',
    type: 'Home' as 'Home' | 'Work',
    isDefault: false
  });

  React.useEffect(() => {
    if (user && (activeTab === 'overview' || activeTab === 'orders' || activeTab === 'tracking')) {
      const fetchOrders = async () => {
        setIsOrdersLoading(true);
        try {
          const token = await user.getIdToken();
          const response = await fetch('/api/orders', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          if (response.ok) {
            const fetchedOrders = await response.json();
            setOrders(fetchedOrders);
          } else {
            console.error('Failed to load orders from network');
          }
        } catch (err) {
          console.error('Error fetching orders:', err);
        } finally {
          setIsOrdersLoading(false);
        }
      };
      fetchOrders();
    }
  }, [user, activeTab]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-brand-yellow border-t-black rounded-full animate-spin"></div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Syncing Ecosystem...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[40px] border-8 border-brand-yellow p-12 shadow-2xl text-center space-y-8"
        >
          <div className="w-20 h-20 bg-black text-brand-yellow rounded-3xl flex items-center justify-center mx-auto rotate-12 shadow-xl">
            <Lock size={32} />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-3xl font-black uppercase italic tracking-tighter text-black">Access Restricted</h1>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
              Please authenticate your credentials to access your personal workspace and logistics data.
            </p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border-2 border-red-100 p-4 rounded-2xl flex items-center space-x-3 text-left"
            >
              <AlertCircle className="text-brand-red shrink-0" size={20} />
              <p className="text-[10px] font-bold text-red-600 uppercase tracking-wide leading-tight">
                {error}
              </p>
            </motion.div>
          )}

          <div className="space-y-3">
            <button 
              onClick={signInWithGoogle}
              disabled={isSigningIn}
              className={cn(
                "w-full text-white p-6 rounded-3xl font-black uppercase italic tracking-widest hover:bg-brand-yellow hover:text-black transition-all shadow-xl group border-b-4 border-gray-900 active:border-b-0 active:translate-y-1 flex items-center justify-center space-x-3",
                isSigningIn ? "bg-gray-400 cursor-not-allowed" : "bg-black"
              )}
            >
              {isSigningIn ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Authenticating...</span>
                </>
              ) : (
                <span>Authenticate with Google</span>
              )}
            </button>

            <button 
              type="button"
              onClick={signInAsLocalAdmin}
              disabled={isSigningIn}
              className="w-full bg-brand-yellow hover:bg-black text-black hover:text-brand-yellow border-4 border-black p-5 rounded-3xl font-black uppercase italic tracking-widest text-xs transition-all shadow-lg active:translate-y-0.5"
            >
              ⚡ Bypass with Local Admin
            </button>
          </div>

          <p className="text-[9px] font-black uppercase text-gray-300 tracking-[0.3em]">Secure Protocols Enabled</p>
        </motion.div>
      </div>
    );
  }

  const currentUser = {
    name: user.displayName || 'Digital Universe User',
    email: user.email || '',
    photoURL: user.photoURL || 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200',
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 pt-24 pb-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0">
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border-4 border-brand-yellow p-8 shadow-xl sticky top-28 transition-colors duration-300">
              <div className="flex items-center space-x-4 mb-10">
                <div className="relative">
                  <img 
                    src={currentUser.photoURL} 
                    alt={currentUser.name} 
                    className="w-16 h-16 rounded-2xl object-cover ring-4 ring-brand-yellow/20"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-brand-yellow p-1.5 rounded-lg shadow-lg">
                    <Edit2 size={12} className="text-black" />
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-black text-black dark:text-white leading-tight uppercase italic truncate w-40">{currentUser.name}</h2>
                  <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">Premium Member</p>
                </div>
              </div>

              <nav className="space-y-2">
                {[
                  { id: 'overview', icon: UserIcon, label: 'Overview' },
                  { id: 'orders', icon: ShoppingBag, label: 'My Orders' },
                  { id: 'tracking', icon: Truck, label: 'Track Shipments' },
                  { id: 'addresses', icon: MapPin, label: 'Addresses' },
                  { id: 'settings', icon: Settings, label: 'Settings' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as Tab)}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-2xl font-black uppercase text-xs tracking-widest transition-all",
                      activeTab === item.id 
                        ? "bg-brand-yellow text-black shadow-lg translate-x-2" 
                        : "text-gray-400 hover:bg-gray-50 hover:text-black"
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon size={18} />
                      <span>{item.label}</span>
                    </div>
                    {activeTab === item.id && <ChevronRight size={14} />}
                  </button>
                ))}
                
                {user?.email === 'basheerbilal36@gmail.com' && (
                  <button
                    onClick={() => navigate('/admin')}
                    className="w-full flex items-center justify-between p-4 bg-brand-yellow/10 border border-brand-yellow/30 text-brand-red font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-brand-yellow hover:text-black transition-all mt-4"
                  >
                    <div className="flex items-center space-x-3">
                      <Shield size={18} />
                      <span>Admin Console</span>
                    </div>
                    <ChevronRight size={14} />
                  </button>
                )}
                
                <div className="pt-8 mt-8 border-t border-gray-100">
                  <button 
                    onClick={signOut}
                    className="w-full flex items-center space-x-3 p-4 rounded-2xl font-black uppercase text-xs tracking-widest text-brand-red hover:bg-brand-red/5 transition-all"
                  >
                    <LogOut size={18} />
                    <span>Logout Account</span>
                  </button>
                </div>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                {activeTab === 'overview' && (
                  <div className="space-y-8">
                    {/* Welcome Header */}
                    <div className="bg-black text-white p-10 rounded-3xl border-4 border-brand-yellow shadow-2xl relative overflow-hidden group">
                      <div className="relative z-10">
                        <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-4">
                          Welcome Back, <span className="text-brand-yellow">{currentUser.name.split(' ')[0]}</span>.
                        </h1>
                        <p className="text-white/50 text-sm font-bold uppercase tracking-widest max-w-lg">
                          Your tech ecosystem is performing at optimal levels. Ready for your next upgrade?
                        </p>
                      </div>
                      <BoxIcon className="absolute -right-20 -bottom-20 w-80 h-80 text-white/5 -rotate-12 group-hover:rotate-0 transition-transform duration-700" />
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        { label: 'Total Orders', value: orders.length.toString(), icon: Package, color: 'bg-brand-red' },
                        { label: 'Active Status', value: 'Prime', icon: Clock, color: 'bg-brand-yellow' },
                        { label: 'Reward Points', value: (orders.length * 100).toLocaleString(), icon: CreditCard, color: 'bg-black' }
                      ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl border-2 border-gray-100 shadow-sm flex items-center space-x-4">
                          <div className={cn("p-4 rounded-xl text-white", stat.color)}>
                            <stat.icon size={24} />
                          </div>
                          <div>
                            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">{stat.label}</p>
                            <p className="text-2xl font-black text-black">{stat.value}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Recent Orders Preview */}
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-black uppercase italic tracking-tighter">Recent Logistics</h3>
                        <button onClick={() => setActiveTab('orders')} className="text-xs font-black uppercase tracking-widest text-brand-red hover:underline">View All</button>
                      </div>
                      <div className="space-y-4">
                        {isOrdersLoading ? (
                          <div className="p-12 text-center">
                            <div className="w-8 h-8 border-4 border-brand-yellow border-t-black rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Loading History...</p>
                          </div>
                        ) : orders.length > 0 ? (
                          orders.slice(0, 2).map((order) => (
                            <div key={order.id} className="bg-white p-6 rounded-2xl border-2 border-gray-100 shadow-sm flex items-center justify-between">
                              <div className="flex items-center space-x-6">
                                <div className="flex -space-x-3">
                                  {order.items.slice(0, 3).map((item, idx) => (
                                    <img key={idx} src={item.image} alt="" className="w-12 h-12 rounded-xl ring-2 ring-white object-cover bg-gray-50 p-1" />
                                  ))}
                                </div>
                                <div>
                                  <p className="text-[10px] font-black uppercase text-gray-400 mb-1">{order.id}</p>
                                  <p className="text-sm font-black uppercase text-black">{order.items[0].name} {order.items.length > 1 && `+${order.items.length - 1} more`}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className={cn(
                                  "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                                  order.status === 'Delivered' ? "bg-green-100 text-green-600" : 
                                  order.status === 'Shipped' ? "bg-brand-yellow/20 text-black border-2 border-brand-yellow" :
                                  "bg-brand-yellow/20 text-black"
                                )}>
                                  {order.status}
                                </span>
                                <p className="text-sm font-black text-black mt-2">Rs {order.total.toLocaleString()}</p>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="p-12 bg-white border-2 border-dashed border-gray-100 rounded-3xl text-center">
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">No recent logistics identified.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-black uppercase italic tracking-tighter">Logistics History</h2>
                    <div className="space-y-4">
                      {isOrdersLoading ? (
                        <div className="p-12 text-center bg-white rounded-3xl border-2 border-gray-100">
                          <div className="w-8 h-8 border-4 border-brand-yellow border-t-black rounded-full animate-spin mx-auto mb-4"></div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Accessing Archives...</p>
                        </div>
                      ) : orders.length > 0 ? (
                        orders.map((order) => (
                          <div key={order.id} className="bg-white rounded-3xl border-2 border-gray-100 overflow-hidden shadow-sm">
                            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                              <div>
                                <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Batch ID: {order.id}</p>
                                <div className="flex items-center space-x-4">
                                  <span className="text-xs font-bold text-gray-600 italic">{new Date(order.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                  <span className={cn(
                                    "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                                    order.status === 'Delivered' ? "bg-green-100 text-green-600" : 
                                    order.status === 'Shipped' ? "bg-brand-yellow/20 text-black border-2 border-brand-yellow" :
                                    "bg-brand-yellow/20 text-black"
                                  )}>
                                    {order.status}
                                  </span>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-xl font-black text-black tracking-tight">Rs {order.total.toLocaleString()}</p>
                              </div>
                            </div>
                            <div className="p-6 space-y-4">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between">
                                  <div className="flex items-center space-x-4">
                                    <img src={item.image} alt="" className="w-16 h-16 rounded-2xl object-cover bg-gray-50 p-2 border border-gray-100" />
                                    <div>
                                      <h4 className="text-sm font-black uppercase text-black italic">{item.name}</h4>
                                      <p className="text-xs font-bold text-gray-400">Qty: {item.quantity} × Rs {item.price.toLocaleString()}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                              {order.status === 'Shipped' && (
                                <div className="pt-6 mt-2 border-t border-gray-50">
                                  <button 
                                    onClick={() => setTrackingOrder(order as Order)}
                                    className="w-full flex items-center justify-center space-x-3 bg-black text-brand-yellow py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-yellow hover:text-black transition-all group"
                                  >
                                    <Truck size={16} className="group-hover:translate-x-2 transition-transform" />
                                    <span>Intercept Live Tracking</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-20 text-center bg-white rounded-[40px] border-4 border-dashed border-gray-100">
                          <h3 className="text-xl font-black uppercase italic tracking-tighter mb-2">No Deployments Found</h3>
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">You haven't initiated any tech logistics yet.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'tracking' && (
                  <div className="space-y-8 text-black dark:text-white">
                    <div className="space-y-2">
                      <span className="text-brand-red dark:text-brand-yellow font-black uppercase tracking-[0.4em] text-[10px]">Real-Time Diagnostics</span>
                      <h2 className="text-3xl font-black uppercase italic tracking-tighter">Live Cargo & Shipments</h2>
                      <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">
                        Real-time dispatch telemetry and premium carrier transit diagnostics.
                      </p>
                    </div>

                    {/* Shipments tracker list */}
                    <div className="space-y-6">
                      {(() => {
                        // Create list of orders to track.
                        // If no database orders exist, load a high-quality mock active order.
                        const activeOrdersToTrack = orders.length > 0 ? orders : [
                          {
                            id: 'XG-9204-MOCK',
                            userId: user.uid,
                            createdAt: new Date(Date.now() - 1.2 * 24 * 60 * 60 * 1000).toISOString(), // 30 hours ago,
                            total: 19803,
                            status: 'Shipped',
                            items: [
                              {
                                productId: '1',
                                name: 'Titanium Combat Smartwatch',
                                price: 19800,
                                quantity: 1,
                                image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=200'
                              }
                            ],
                            shippingAddress: {
                              fullName: user.displayName || 'Universal Premium Member',
                              phoneNumber: '+92 300 1234567',
                              street: 'Sector 4, Phase 6, DHA',
                              city: 'Karachi',
                              state: 'Sindh',
                              zipCode: '75500',
                              lat: 24.8601,
                              lng: 67.0011
                            }
                          }
                        ];

                        const getEstimatedTime = (dateString: string, status: string) => {
                          const createdDate = new Date(dateString);
                          if (isNaN(createdDate.getTime())) return { text: '2-4 business days', range: 'Standard Courier Shipping' };
                          
                          const estimatedMin = new Date(createdDate.getTime() + 2 * 24 * 60 * 60 * 1000);
                          const estimatedMax = new Date(createdDate.getTime() + 4 * 24 * 60 * 60 * 1000);
                          
                          const formatter = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
                          
                          if (status === 'Delivered') {
                            return {
                              text: `Delivered on ${formatter.format(estimatedMin)}`,
                              range: 'Delivered successfully via TCS Express'
                            };
                          } else if (status === 'Cancelled') {
                            return {
                              text: 'Delivery Cancelled',
                              range: 'Order flagged or cancelled by user request'
                            };
                          } else if (status === 'Pending') {
                            return {
                              text: `${formatter.format(estimatedMin)} - ${formatter.format(estimatedMax)}`,
                              range: 'Processing at Karachi Central Hub'
                            };
                          } else { // Shipped
                            return {
                              text: `Est. Arrival: ${formatter.format(estimatedMin)}`,
                              range: 'In-transit via Leopards Courier Express link'
                            };
                          }
                        };

                        return activeOrdersToTrack.map((order) => {
                          const estimate = getEstimatedTime(order.createdAt, order.status);
                          const isMock = order.id.includes('MOCK');
                          
                          // Determine tracking active stage (0 to 3)
                          let activeStage = 0;
                          if (order.status === 'Pending') activeStage = 1;
                          if (order.status === 'Shipped') activeStage = 2;
                          if (order.status === 'Delivered') activeStage = 3;

                          return (
                            <div key={order.id} className="bg-white dark:bg-zinc-900 rounded-3xl border-2 border-gray-100 dark:border-zinc-800 overflow-hidden shadow-sm p-6 sm:p-8 space-y-8 text-black dark:text-white transition-all duration-300">
                              {/* Header & Estimates */}
                              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-100 dark:border-zinc-800">
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <p className="text-[10px] font-black uppercase text-gray-400 dark:text-zinc-500">Logistics Track ID</p>
                                    {isMock && (
                                      <span className="bg-brand-yellow/10 text-brand-red text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest">Simulator Preview</span>
                                    )}
                                  </div>
                                  <p className="text-sm font-black text-black dark:text-white font-mono uppercase tracking-tight">{order.id}</p>
                                </div>

                                <div className="text-left sm:text-right">
                                  <p className="text-[10px] font-black uppercase text-gray-400 dark:text-zinc-500 mb-1">Carrier Status</p>
                                  <span className={cn(
                                    "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest inline-block",
                                    order.status === 'Delivered' ? "bg-green-100 dark:bg-green-950/40 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-800" : 
                                    order.status === 'Shipped' ? "bg-brand-yellow/20 text-black dark:text-brand-yellow border-2 border-brand-yellow" :
                                    order.status === 'Cancelled' ? "bg-red-100 dark:bg-red-950/40 text-red-500 dark:text-red-400 border border-red-200 dark:border-red-900" :
                                    "bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white border border-zinc-200 dark:border-zinc-700"
                                  )}>
                                    {order.status}
                                  </span>
                                </div>
                              </div>

                              {/* Estimated Shipping times box */}
                              <div className="bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 rounded-xl bg-brand-yellow/10 text-brand-yellow flex items-center justify-center shrink-0">
                                    <Truck size={24} />
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-black uppercase text-gray-400 dark:text-zinc-500 mb-0.5">Estimated Delivery Window</p>
                                    <h4 className="text-base font-black text-black dark:text-white">{estimate.text}</h4>
                                    <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 mt-0.5">{estimate.range}</p>
                                  </div>
                                </div>
                                <div className="text-left md:text-right">
                                  <p className="text-[10px] font-black uppercase text-gray-400 dark:text-zinc-500 mb-1">Carrier Partner</p>
                                  <span className="text-xs font-black uppercase tracking-wider text-black dark:text-white font-mono">
                                    {order.status === 'Pending' ? 'Awaiting Dispatch Hub' : 'Leopards Express Courier (LEC-8429104)'}
                                  </span>
                                </div>
                              </div>

                              {/* Visual Progress Timeline */}
                              <div className="space-y-4">
                                <h4 className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest">Transit Progress</h4>
                                <div className="relative pt-4">
                                  {/* Progress Line Background */}
                                  <div className="absolute top-8 left-4 right-4 h-1 bg-zinc-200 dark:bg-zinc-800 -translate-y-1/2 z-0 hidden md:block" />
                                  {/* Active Progress Line */}
                                  <div 
                                    className="absolute top-8 left-4 h-1 bg-brand-yellow -translate-y-1/2 z-0 hidden md:block transition-all duration-1000"
                                    style={{ width: `${activeStage === 3 ? 'calc(100% - 32px)' : activeStage === 2 ? '66.6%' : activeStage === 1 ? '33.3%' : '0%'}` }}
                                  />

                                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
                                    {[
                                      { title: 'Ordered & Verified', desc: 'Secure token authentication complete', badge: 'Step 01' },
                                      { title: 'Packaging Completed', desc: 'Symmetrical diagnostic quality validation', badge: 'Step 02' },
                                      { title: 'In Transit Route', desc: 'Carrier clearance signed and dispatched', badge: 'Step 03' },
                                      { title: 'Delivered Securely', desc: 'Arrived intact at designated shipping node', badge: 'Step 04' }
                                    ].map((step, idx) => {
                                      const isPassed = activeStage >= idx;
                                      return (
                                        <div key={idx} className="flex md:flex-col items-start gap-4 md:gap-3 text-left">
                                          <div className={cn(
                                            "w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 font-mono text-[10px] font-black transition-all shadow-md",
                                            isPassed 
                                              ? "bg-brand-yellow border-black text-black scale-110" 
                                              : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-650"
                                          )}>
                                            {idx + 1}
                                          </div>
                                          <div className="space-y-1">
                                            <p className="text-[8px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest">{step.badge}</p>
                                            <h5 className={cn(
                                              "text-xs font-black uppercase tracking-tight",
                                              isPassed ? "text-black dark:text-white" : "text-gray-400 dark:text-zinc-500"
                                            )}>{step.title}</h5>
                                            <p className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 leading-tight max-w-[180px]">{step.desc}</p>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>

                              {/* Products listed inside shipment */}
                              <div className="space-y-3 pt-6 border-t border-gray-100 dark:border-zinc-800">
                                <h4 className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest">Crates & Assemblies Included</h4>
                                <div className="space-y-3">
                                  {order.items.map((item, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-gray-50 dark:border-zinc-850">
                                      <div className="flex items-center space-x-4">
                                        <img src={item.image} alt="" className="w-12 h-12 rounded-xl object-cover bg-white dark:bg-zinc-900 p-1.5 border border-zinc-100 dark:border-zinc-800" />
                                        <div>
                                          <h5 className="text-xs font-black uppercase text-black dark:text-white tracking-tight">{item.name}</h5>
                                          <p className="text-[10px] font-bold text-gray-400 dark:text-zinc-500">Quantity: {item.quantity} × Rs {item.price.toLocaleString()}</p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Tracking Map Trigger */}
                              <div className="pt-4">
                                <button 
                                  onClick={() => setTrackingOrder(order as any)}
                                  className="w-full flex items-center justify-center space-x-3 bg-black dark:bg-zinc-800 text-brand-yellow font-black py-4 border border-transparent dark:border-zinc-750 rounded-2xl text-[10px] uppercase tracking-widest hover:bg-brand-yellow hover:text-black transition-all group cursor-pointer"
                                >
                                  <Navigation size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                  <span>Intercept Navigation Overlay</span>
                                </button>
                              </div>
                            </div>
                          );
                        });
                      })()}
                    </div>
                  </div>
                )}

                {activeTab === 'addresses' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-black uppercase italic tracking-tighter">Delivery Nodes</h2>
                      <button 
                        onClick={() => setIsAddingAddress(true)}
                        className="flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-yellow hover:text-black transition-all"
                      >
                        <Plus size={16} />
                        <span>Add New Entry</span>
                      </button>
                    </div>

                    {isAddingAddress ? (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-[40px] border-4 border-brand-yellow p-8 sm:p-12 shadow-2xl relative"
                      >
                        <button 
                          onClick={() => setIsAddingAddress(false)}
                          className="absolute top-6 right-6 p-2 rounded-xl hover:bg-gray-100 transition-all text-gray-400"
                        >
                          <CloseIcon size={20} />
                        </button>

                        <div className="space-y-8">
                          <header className="space-y-2">
                             <h3 className="text-2xl font-black uppercase italic tracking-tighter">New Logistic Node</h3>
                             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                               Select location on map to auto-initialize address parameters.
                             </p>
                          </header>

                          <MapPicker 
                             onAddressSelect={(addr) => {
                               setAddressForm(prev => ({
                                 ...prev,
                                 street: addr.street,
                                 city: addr.city,
                                 state: addr.state,
                                 zipCode: addr.zipCode
                               }));
                             }}
                          />

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <div className="space-y-2">
                               <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest ml-1">Full Name</label>
                               <input 
                                 type="text" 
                                 placeholder="RECIPIENT NAME"
                                 className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-4 text-[11px] font-black uppercase italic placeholder:text-gray-300 focus:border-brand-yellow outline-none transition-all"
                                 value={addressForm.fullName}
                                 onChange={e => setAddressForm({...addressForm, fullName: e.target.value})}
                               />
                             </div>
                             <div className="space-y-2">
                               <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest ml-1">Phone Reference</label>
                               <input 
                                 type="text" 
                                 placeholder="+92 XXX XXXXXXX"
                                 className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-4 text-[11px] font-black uppercase italic placeholder:text-gray-300 focus:border-brand-yellow outline-none transition-all"
                                 value={addressForm.phoneNumber}
                                 onChange={e => setAddressForm({...addressForm, phoneNumber: e.target.value})}
                               />
                             </div>
                             <div className="md:col-span-2 space-y-2">
                               <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest ml-1">Detected Street Address</label>
                               <input 
                                 type="text" 
                                 placeholder="STREET / BLOCK / AREA"
                                 className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-4 text-[11px] font-black uppercase italic placeholder:text-gray-300 focus:border-brand-yellow outline-none transition-all font-sans italic not-italic"
                                 value={addressForm.street}
                                 onChange={e => setAddressForm({...addressForm, street: e.target.value})}
                               />
                             </div>
                             <div className="space-y-2">
                               <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest ml-1">City Node</label>
                               <input 
                                 type="text" 
                                 placeholder="CITY"
                                 className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-4 text-[11px] font-black uppercase italic placeholder:text-gray-300 focus:border-brand-yellow outline-none transition-all"
                                 value={addressForm.city}
                                 onChange={e => setAddressForm({...addressForm, city: e.target.value})}
                               />
                             </div>
                             <div className="space-y-2">
                               <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest ml-1">Postal Protocol</label>
                               <input 
                                 type="text" 
                                 placeholder="ZIP CODE"
                                 className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl p-4 text-[11px] font-black uppercase italic placeholder:text-gray-300 focus:border-brand-yellow outline-none transition-all"
                                 value={addressForm.zipCode}
                                 onChange={e => setAddressForm({...addressForm, zipCode: e.target.value})}
                               />
                             </div>
                          </div>

                          <div className="flex items-center space-x-6">
                            <button 
                              onClick={() => setAddressForm({...addressForm, type: 'Home'})}
                              className={cn(
                                "flex-1 p-4 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 transition-all",
                                addressForm.type === 'Home' ? "bg-black text-brand-yellow border-black" : "bg-white text-gray-400 border-gray-100"
                              )}
                            >
                              Home Sector
                            </button>
                            <button 
                              onClick={() => setAddressForm({...addressForm, type: 'Work'})}
                              className={cn(
                                "flex-1 p-4 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 transition-all",
                                addressForm.type === 'Work' ? "bg-black text-brand-yellow border-black" : "bg-white text-gray-400 border-gray-100"
                              )}
                            >
                              Work Sector
                            </button>
                          </div>

                          <div className="flex items-center space-x-4 pt-6 border-t border-gray-100">
                             <button 
                               onClick={() => setIsAddingAddress(false)}
                               className="flex-1 p-5 rounded-2xl bg-gray-100 text-gray-400 text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-all font-sans italic not-italic"
                             >
                               Cancel Scan
                             </button>
                             <button 
                               className="flex-1 p-5 rounded-2xl bg-brand-yellow text-black text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-brand-yellow transition-all shadow-xl"
                               onClick={() => setIsAddingAddress(false)}
                             >
                               Initialize Node
                             </button>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {mockUser.addresses.map((address) => (
                        <div key={address.id} className={cn(
                          "bg-white p-8 rounded-3xl border-2 transition-all shadow-sm",
                          address.isDefault ? "border-brand-yellow" : "border-gray-100"
                        )}>
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-3">
                              <div className={cn(
                                "p-2 rounded-lg",
                                address.type === 'Home' ? "bg-brand-yellow/10 text-brand-yellow" : "bg-brand-red/10 text-brand-red"
                              )}>
                                <MapPin size={18} />
                              </div>
                              <span className="text-xs font-black uppercase tracking-widest text-black">{address.type}</span>
                            </div>
                            {address.isDefault && (
                              <span className="bg-brand-yellow text-black px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest italic">Default</span>
                            )}
                          </div>
                          <div className="space-y-2 mb-8">
                            <h4 className="text-sm font-black uppercase text-black">{address.fullName}</h4>
                            <p className="text-xs font-bold text-gray-500 leading-relaxed">{address.street}, {address.city}, {address.state} - {address.zipCode}</p>
                            <p className="text-xs font-bold text-gray-400 italic">COM: {address.phoneNumber}</p>
                          </div>
                          <div className="flex items-center space-x-4 pt-6 border-t border-gray-50">
                            <button className="flex-1 flex items-center justify-center space-x-2 p-3 rounded-xl bg-gray-50 text-gray-600 text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                              <Edit2 size={14} />
                              <span>Edit</span>
                            </button>
                            <button className="p-3 rounded-xl bg-gray-50 text-brand-red hover:bg-brand-red hover:text-white transition-all">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

                {activeTab === 'settings' && (
                  <div className="space-y-8">
                    <h2 className="text-2xl font-black uppercase italic tracking-tighter">System Configuration</h2>
                    <div className="bg-white rounded-3xl border-2 border-gray-100 shadow-sm divide-y divide-gray-100 overflow-hidden">
                      {[
                        { label: 'Display Name', value: currentUser.name, type: 'text' },
                        { label: 'Communication Email', value: currentUser.email, type: 'email' },
                        { label: 'Account Security', value: 'Google Authenticated', type: 'password' },
                      ].map((field, i) => (
                        <div key={i} className="p-8 flex items-center justify-between hover:bg-gray-50/50 transition-all">
                          <div>
                            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">{field.label}</p>
                            <p className="text-sm font-black text-black">{field.value}</p>
                          </div>
                          <button className="text-[10px] font-black uppercase tracking-widest text-brand-red hover:underline">Update</button>
                        </div>
                      ))}
                    </div>

                    <div className="bg-red-50 p-8 rounded-3xl border-2 border-red-100">
                      <h3 className="text-brand-red font-black uppercase italic tracking-tighter mb-4">Danger Zone</h3>
                      <p className="text-xs font-bold text-red-600/60 uppercase tracking-widest mb-6">Terminate your wearable ecosystem data and account permanently.</p>
                      <button className="bg-brand-red text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg">
                        Deactivate Account
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Global Tracking Modal */}
      <AnimatePresence>
        {trackingOrder && (
          <>
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setTrackingOrder(null)}
               className="fixed inset-0 bg-black/90 backdrop-blur-md z-[200]"
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 50 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 50 }}
               className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-[600px] z-[201] flex flex-col"
            >
              <div className="bg-zinc-900 rounded-[40px] border-4 border-brand-yellow overflow-hidden shadow-2xl flex flex-col h-full sm:h-auto max-h-[90vh]">
                 <header className="p-8 border-b border-white/10 flex items-center justify-between bg-black">
                    <div>
                       <p className="text-[10px] font-black text-brand-yellow uppercase tracking-widest mb-1 italic">Interceptor Scan</p>
                       <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Logistics Status: {trackingOrder.id}</h3>
                    </div>
                    <button 
                      onClick={() => setTrackingOrder(null)}
                      className="p-3 bg-white/5 text-white/40 hover:text-white rounded-2xl transition-all"
                    >
                      <CloseIcon size={20} />
                    </button>
                 </header>

                 <div className="flex-1 overflow-y-auto p-8 space-y-8">
                    <DeliveryTracker 
                       destination={{ 
                         lat: (trackingOrder as any).shippingAddress.lat || 24.8607, 
                         lng: (trackingOrder as any).shippingAddress.lng || 67.0011 
                       }} 
                    />

                    <div className="space-y-6">
                       <h4 className="text-[10px] font-black text-white/30 uppercase tracking-widest">Protocol Execution</h4>
                       <div className="space-y-4">
                          {[
                            { time: '09:42 AM', step: 'Package Cleared Customs Hub', active: false },
                            { time: '11:15 AM', step: 'Arrival at Regional Distribution Node', active: false },
                            { time: '02:30 PM', step: 'Out for Deployment', active: true },
                          ].map((log, i) => (
                            <div key={i} className={cn(
                              "flex items-start space-x-4 p-4 rounded-2xl border-2 transition-all",
                              log.active ? "bg-brand-yellow/5 border-brand-yellow" : "border-white/5 opacity-40"
                            )}>
                               <div className={cn(
                                 "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                                 log.active ? "bg-brand-yellow text-black" : "bg-white/10 text-white/50"
                               )}>
                                  {log.active ? <CheckCircle2 size={16} /> : <Clock size={16} />}
                               </div>
                               <div>
                                  <p className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1">{log.time}</p>
                                  <p className="text-[11px] font-black text-white uppercase italic">{log.step}</p>
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>

                 <footer className="p-8 border-t border-white/10 bg-black flex items-center justify-between">
                    <div>
                       <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">Operator Contact</p>
                       <p className="text-[10px] font-black text-white uppercase">+92 300 0000000</p>
                    </div>
                    <button className="bg-brand-yellow text-black px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all shadow-xl">
                       Full Terminal View
                    </button>
                 </footer>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const BoxIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5" />
    <path d="M12 22V12" />
  </svg>
);
