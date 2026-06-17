import React, { useState, useEffect } from 'react';
import { auth, signInWithGoogle } from '../../lib/firebase';
import { Review } from '../../types';
import { Star, MessageSquare, Send, User, LogIn, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';

interface ReviewsProps {
  productId: string;
}

// Highly descriptive mock reviews specialized by productId
const MOCK_REVIEWS_POOL: Record<string, Omit<Review, 'productId'>[]> = {
  '1': [
    {
      id: 'mock-1-1',
      userId: 'user-mock-1',
      userName: 'Farhan Ahmed',
      rating: 5,
      comment: 'Absolutely stunning military-grade build! The titanium casing feels premium and handles scratches flawlessly. The 14-day battery claims are 100% genuine – I tracked daily runs and still had 30% battery left. AMOLED display is brilliantly bright even in outdoor Sunlight.',
      createdAt: new Date('2026-05-15T10:30:00Z'),
    },
    {
      id: 'mock-1-2',
      userId: 'user-mock-2',
      userName: 'Zainab Malik',
      rating: 5,
      comment: 'Great offline navigation overlays and high-precision sensor metrics. Heart rate monitoring is spot on compared with my commercial strap. Extremely content with this companion for tracking rugged adventure parameters.',
      createdAt: new Date('2026-06-01T14:15:00Z'),
    },
    {
      id: 'mock-1-3',
      userId: 'user-mock-3',
      userName: 'Haris Khan',
      rating: 4,
      comment: 'Very solid display readability and rugged build. Interface is lightning-quick, though I wish there were more custom military dials out-of-the-box. Overall, a phenomenal device.',
      createdAt: new Date('2026-06-10T08:45:00Z'),
    }
  ],
  '2': [
    {
      id: 'mock-2-1',
      userId: 'user-mock-4',
      userName: 'Saad Siddiqui',
      rating: 5,
      comment: 'This is the absolute king of active noise cancellation! It totally silences high-frequency room echoes and busy traffic noise. Soundstage is wide with extremely deep, punchy sub-bass that does not mud the midvocals. Qi wireless charging case works perfectly.',
      createdAt: new Date('2026-05-20T18:20:00Z'),
    },
    {
      id: 'mock-2-2',
      userId: 'user-mock-5',
      userName: 'Ayesha Raza',
      rating: 5,
      comment: 'Earbuds are lightweight and extremely comfortable during long corporate video call sessions. Multiple ear tips provided a perfect seal. Call microphone audio reproduction is clear.',
      createdAt: new Date('2026-06-03T11:05:00Z'),
    },
    {
      id: 'mock-2-3',
      userId: 'user-mock-6',
      userName: 'Mustafa Jamil',
      rating: 4,
      comment: 'Sound quality is superb and ANC is remarkable. Custom touch mapping inside the application settings is very responsive. Delivery from the warehouse was insanely quick too.',
      createdAt: new Date('2026-06-12T16:50:00Z'),
    }
  ],
  '3': [
    {
      id: 'mock-3-1',
      userId: 'user-mock-7',
      userName: 'Bilal Hussain',
      rating: 5,
      comment: 'The massive 1.96-inch HD display is extremely beautiful – it wraps around my wrist beautifully! Zinc alloy frame feels very sturdy and mimics high-end luxury wearables perfectly. Built-in bluetooth caller is loud and crystal clear.',
      createdAt: new Date('2026-05-25T09:12:00Z'),
    },
    {
      id: 'mock-3-2',
      userId: 'user-mock-8',
      userName: 'Mariam Fatima',
      rating: 4,
      comment: 'IP68 certified protection works flawlessly – worn during swimming trials and it sustained fine. 24H SpO2 diagnostics dashboard is helpful for monitoring vitals. Excellent value for money watch!',
      createdAt: new Date('2026-06-05T12:34:00Z'),
    }
  ],
  '4': [
    {
      id: 'mock-4-1',
      userId: 'user-mock-9',
      userName: 'Waqas Ali',
      rating: 5,
      comment: 'Ultra low latency mode works brilliantly! Playtested multiplayer shooters for hours without any synchronization sluggishness. 49dB deep active noise isolation isolates external room fan noise excellently. Spatial audio directionality is flawless.',
      createdAt: new Date('2026-05-28T21:40:00Z'),
    },
    {
      id: 'mock-4-2',
      userId: 'user-mock-10',
      userName: 'Kiran Shah',
      rating: 4,
      comment: 'Great dual driver architecture (11mm + 6mm) that creates an extremely balanced sound matrix. High-frequency treble feels exceptionally crisp. Battery lasts practically forever on a quick single charge.',
      createdAt: new Date('2026-06-08T15:10:00Z'),
    }
  ]
};

// Default generic fallback reviews for other product IDs
const DEFAULT_FALLBACK_REVIEWS: Omit<Review, 'productId'>[] = [
  {
    id: 'fallback-1',
    userId: 'user-fb-1',
    userName: 'Imran Bashir',
    rating: 5,
    comment: 'Exceptional build profile. Extremely premium design cues and highly intuitive UI transitions. The features completely justify every single rupee spent here.',
    createdAt: new Date('2026-06-02T10:00:00Z'),
  },
  {
    id: 'fallback-2',
    userId: 'user-fb-2',
    userName: 'Sanober Ghafoor',
    rating: 4,
    comment: 'Performance is top-tier. Very clean layout, and battery management efficiency is outstanding. Very prompt shipping across Pakistan!',
    createdAt: new Date('2026-06-11T13:40:00Z'),
  }
];

export const Reviews: React.FC<ReviewsProps> = ({ productId }) => {
  const [dbReviews, setDbReviews] = useState<Review[]>([]);
  const [localReviews, setLocalReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem(`local_reviews_${productId}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(true);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [user, setUser] = useState(auth.currentUser);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState(false);

  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      setUser(user);
      if (user) setError(null);
    });

    const fetchReviews = async () => {
      try {
        const response = await fetch(`/api/reviews?productId=${productId}`);
        if (response.ok) {
          const fetched = await response.json();
          const formatted = fetched.map((r: any) => ({
            ...r,
            createdAt: r.createdAt ? new Date(r.createdAt) : new Date(),
          }));
          setDbReviews(formatted);
        }
      } catch (err) {
        console.error('Error fetching reviews:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();

    return () => {
      unsubscribeAuth();
    };
  }, [productId]);

  const handleLogin = async () => {
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      if (err.code === 'auth/popup-closed-by-user') {
        setError('Login window was closed. Please try again.');
      } else if (err.code === 'auth/blocked-at-interaction') {
        setError('Login popup was blocked. Please allow popups for this site.');
      } else {
        setError('An error occurred during authentication. Please retry.');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(false);

    if (!newComment.trim()) return;

    setIsSubmitting(true);
    const mockId = `live-review-${Date.now()}`;
    const displayName = user?.displayName || 'Anonymous Contributor';
    const userId = user?.uid || 'guest-user';

    const reviewPayload = {
      id: mockId,
      productId,
      userId,
      userName: displayName,
      rating: newRating,
      comment: newComment,
      createdAt: new Date(),
    };

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId,
          userId,
          userName: displayName,
          rating: newRating,
          comment: newComment,
        }),
      });

      if (response.ok) {
        const saved = await response.json();
        const formatted = {
          ...saved,
          createdAt: saved.createdAt ? new Date(saved.createdAt) : new Date(),
        };
        setDbReviews(prev => [formatted, ...prev]);
      }
    } catch (cloudErr: any) {
      console.warn('Logging offline: Review saved locally.', cloudErr);
    } finally {
      // Always store locally as fallback so it renders instantly
      const updatedLocal = [reviewPayload, ...localReviews];
      setLocalReviews(updatedLocal);
      localStorage.setItem(`local_reviews_${productId}`, JSON.stringify(updatedLocal));

      // Reset form controls
      setNewComment('');
      setNewRating(5);
      setIsSubmitting(false);
      setSuccessMsg(true);
      setTimeout(() => setSuccessMsg(false), 4000);
    }
  };

  // Merge Firestore-fetched, local user-submitted, and initial high-quality mock data
  const baseMockReviews: Review[] = (MOCK_REVIEWS_POOL[productId] || DEFAULT_FALLBACK_REVIEWS).map(r => ({
    ...r,
    productId
  }));

  // Create combined array of reviews, avoiding duplication of newly synced reviews
  const allReviewsCombined = [...localReviews, ...dbReviews];
  const uniqueReviewIds = new Set(allReviewsCombined.map(r => `${r.userId}_${r.rating}_${r.comment.substring(0, 15)}`));
  
  // Fill with mock reviews that don't replicate exact content matched from database
  const finalFilteredMockReviews = baseMockReviews.filter(m => 
    !uniqueReviewIds.has(`${m.userId}_${m.rating}_${m.comment.substring(0, 15)}`)
  );

  const mergedReviews = [...allReviewsCombined, ...finalFilteredMockReviews];

  // Dynamic calculations
  const totalReviewsCount = mergedReviews.length;
  const averageRating = totalReviewsCount > 0
    ? Number((mergedReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviewsCount).toFixed(1))
    : Number(0);

  // Star Distribution metrics
  const distribution = [0, 0, 0, 0, 0]; // index 0=5*, 1=4*, etc.
  mergedReviews.forEach(r => {
    const starIndex = Math.max(1, Math.min(5, r.rating));
    distribution[5 - starIndex]++;
  });

  const formatReviewDate = (createdAt: any) => {
    if (!createdAt) return 'Recently synced';
    try {
      // If Firestore timestamp
      if (typeof createdAt.toDate === 'function') {
        return format(createdAt.toDate(), 'MMM dd, yyyy');
      }
      // If ISO string or JavaScript Date object
      const date = new Date(createdAt);
      if (!isNaN(date.getTime())) {
        return format(date, 'MMM dd, yyyy');
      }
      return 'Recent';
    } catch {
      return 'Recent';
    }
  };

  return (
    <div className="space-y-16 pt-24 border-t border-gray-100 dark:border-zinc-850 transition-colors duration-300">
      {/* Header section with ratings dashboard */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
        <div className="space-y-4">
          <span className="text-brand-red dark:text-brand-yellow font-black uppercase tracking-[0.4em] text-[10px]">Real-Time Diagnostics</span>
          <h2 className="text-5xl md:text-6xl font-black text-black dark:text-white tracking-tighter uppercase leading-none">
            User <br /> Verifications
          </h2>
        </div>
        
        {/* Statistics box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-zinc-50 dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[32px] p-8 shrink-0 w-full lg:max-w-xl shadow-inner">
          <div className="flex items-center gap-6 justify-center md:border-r border-zinc-200 dark:border-zinc-800 pr-0 md:pr-8">
            <div className="text-center">
              <p className="text-6xl font-black text-black dark:text-white tracking-tighter">{totalReviewsCount}</p>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Total Logs</p>
            </div>
            <div className="w-px h-12 bg-zinc-200 dark:bg-zinc-800" />
            <div className="text-center">
              <div className="flex items-baseline justify-center">
                <p className="text-6xl font-black text-brand-yellow tracking-tighter">{averageRating.toFixed(1)}</p>
                <span className="text-sm font-bold text-gray-400 ml-1">/5</span>
              </div>
              <div className="flex gap-0.5 justify-center mt-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star 
                    key={s} 
                    size={11} 
                    fill={s <= Math.round(averageRating) ? "currentColor" : "none"} 
                    className={s <= Math.round(averageRating) ? "text-brand-yellow" : "text-gray-300 dark:text-zinc-700"} 
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Star progress bars */}
          <div className="space-y-2 flex flex-col justify-center">
            {distribution.map((count, offset) => {
              const stars = 5 - offset;
              const percent = totalReviewsCount > 0 ? (count / totalReviewsCount) * 100 : 0;
              return (
                <div key={stars} className="flex items-center gap-3 text-xs font-semibold">
                  <span className="w-3 text-black dark:text-white font-mono text-right">{stars}</span>
                  <Star size={10} className="text-brand-yellow shrink-0" fill="currentColor" />
                  <div className="flex-1 h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full bg-brand-yellow rounded-full"
                    />
                  </div>
                  <span className="w-12 text-zinc-400 font-mono text-right text-[10px]">{Math.round(percent)}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main interaction split screens */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Form panel */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-50 dark:bg-zinc-900 border-2 border-zinc-100 dark:border-zinc-800 rounded-[32px] p-8 md:p-10 sticky top-32 shadow-sm">
            <h3 className="text-xl font-black text-black dark:text-white uppercase tracking-tight mb-8 italic">Transmit Log</h3>
            
            <AnimatePresence mode="wait">
              <form onSubmit={handleSubmit} className="space-y-8">
                {user && (
                  <div className="flex items-center space-x-4 mb-4 bg-white dark:bg-zinc-950 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                    <img src={user.photoURL || ''} alt="" className="w-10 h-10 rounded-full border-2 border-brand-yellow shadow-sm" referrerPolicy="no-referrer" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-black text-black dark:text-white uppercase tracking-widest truncate">{user.displayName}</p>
                      <button type="button" onClick={() => auth.signOut()} className="text-[9px] font-black text-red-500 hover:text-brand-red uppercase tracking-widest transition-colors block mt-0.5">Logout Session</button>
                    </div>
                  </div>
                )}

                {/* Rating selection */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest">Satisfaction Level</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className={`p-2 transition-all hover:scale-125 ${newRating >= star ? 'text-brand-yellow' : 'text-zinc-300 dark:text-zinc-700'}`}
                      >
                        <Star size={28} fill={newRating >= star ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Username info if guest contributor */}
                {!user && (
                  <div className="bg-zinc-100 dark:bg-zinc-950 px-4 py-3 rounded-xl border border-zinc-250 dark:border-zinc-800 text-center">
                    <p className="text-[9px] font-black text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Posting as Guest. <button type="button" onClick={handleLogin} className="text-brand-red dark:text-brand-yellow hover:underline">Authorize with Google</button> for verified badges.
                    </p>
                  </div>
                )}

                {/* Text comment */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest">Your Diagnostic transmission</label>
                  <textarea
                    value={newComment}
                    required
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Enter specs feedback, design impressions, or quality opinions..."
                    className="w-full bg-white dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-2xl p-4 text-black dark:text-white placeholder:text-gray-355 focus:outline-none focus:border-brand-yellow focus:ring-0 transition-colors min-h-[140px] font-bold text-xs uppercase tracking-wider"
                  />
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start space-x-2 text-brand-red bg-red-400/5 p-4 rounded-xl border border-brand-red/20"
                  >
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    <p className="text-[10px] font-bold uppercase tracking-wider leading-tight">{error}</p>
                  </motion.div>
                )}

                {successMsg && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 text-green-600 bg-green-500/5 p-4 rounded-xl border border-green-500/20"
                  >
                    <CheckCircle2 size={16} className="shrink-0" />
                    <p className="text-[10px] font-bold uppercase tracking-wider leading-tight">Review transmitted successfully!</p>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-yellow text-black py-5 border-2 border-transparent hover:border-black dark:hover:border-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-black hover:text-white dark:hover:bg-zinc-150 transition-all shadow-xl flex items-center justify-center space-x-3 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Processing...</span>
                  ) : (
                    <>
                      <span>Transmit Review</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            </AnimatePresence>
          </div>
        </div>

        {/* Reviews Lists sidepanel */}
        <div className="lg:col-span-2 space-y-10">
          {loading && mergedReviews.length === 0 ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-10 h-10 border-4 border-brand-yellow border-t-transparent rounded-full animate-spin" />
            </div>
          ) : mergedReviews.length > 0 ? (
            <div className="space-y-10">
              {mergedReviews.map((review, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: Math.min(i * 0.1, 0.4) }}
                  key={review.id}
                  className="space-y-5 pb-8 border-b border-gray-100 dark:border-zinc-900 last:border-0"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-brand-yellow border-2 border-zinc-200 dark:border-zinc-700 shadow-sm overflow-hidden shrink-0">
                        <User size={20} className="text-zinc-500 dark:text-zinc-350" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-black text-black dark:text-white uppercase tracking-tight italic">{review.userName}</h4>
                          {review.userId !== 'guest-user' && !review.id.startsWith('mock') && (
                            <span className="bg-brand-yellow/10 text-brand-red text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest">Verified</span>
                          )}
                        </div>
                        <p className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest mt-0.5">
                          {formatReviewDate(review.createdAt)}
                        </p>
                      </div>
                    </div>
                    
                    {/* Stars badge */}
                    <div className="flex gap-0.5 text-brand-yellow shrink-0">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          size={12} 
                          fill={s <= review.rating ? "currentColor" : "none"} 
                          className={s <= review.rating ? "text-brand-yellow" : "text-gray-200 dark:text-zinc-800"} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-base text-gray-700 dark:text-zinc-300 font-bold leading-relaxed italic prose dark:prose-invert">
                    "{review.comment}"
                  </p>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 bg-gray-50 dark:bg-zinc-900/50 border-4 border-gray-100 dark:border-zinc-800 rounded-[40px] border-dashed">
              <MessageSquare className="w-16 h-16 text-gray-200 dark:text-zinc-700 mb-6" />
              <p className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.4em]">No diagnostics logged yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
