'use client';

import { useState } from 'react';
import { X, Lock, Zap, CheckCircle2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { initRazorpay, openCheckout } from '@/lib/razorpay';

interface UnlockModalProps {
  listingId: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function UnlockModal({ listingId, isOpen, onClose, onSuccess }: UnlockModalProps) {
  const { isAuthenticated, user, session } = useAuth();
  const [selectedOption, setSelectedOption] = useState<'single' | 'duo' | 'bundle' | 'week'>('single');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handlePay = async () => {
    if (!isAuthenticated || !user || !session) {
      toast.error('Please login to continue.');
      return;
    }

    try {
      setLoading(true);
      
      // 1. Initialize Razorpay Script
      const isLoaded = await initRazorpay();
      if (!isLoaded) {
        toast.error('Razorpay SDK failed to load. Check your connection.');
        return;
      }

      // 2. Create Order on our backend
      const res = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify({ listing_id: listingId, unlock_type: selectedOption })
      });
      
      const data = await res.json();
      
      if (data.already_unlocked) {
        toast.success('Contact already unlocked!');
        onSuccess();
        onClose();
        return;
      }

      if (!data.order_id) {
        throw new Error('Failed to create order');
      }

      // 3. Open Razorpay Checkout
      openCheckout(
        data.order_id,
        data.amount,
        user.user_metadata?.phone || '',
        async (response) => {
          // Success Handler
          setLoading(true);
          try {
            const verifyRes = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(response)
            });
            const verifyData = await verifyRes.json();
            
            if (verifyData.verified) {
              toast.success('Contact unlocked! 🎉');
              onSuccess();
              onClose();
            } else {
              toast.error('Payment failed. Try again.');
            }
          } catch (e) {
            toast.error('Error verifying payment.');
          } finally {
            setLoading(false);
          }
        },
        () => {
          // Failure Handler
          setLoading(false);
          toast.error('Payment cancelled');
        }
      );

    } catch (error) {
      console.error('Payment flow error:', error);
      toast.error('Could not initiate payment. Try again.');
    } finally {
      // Don't set loading false here because Razorpay is an overlay
      // We set it false in the handlers
    }
  };

  const options = [
    { id: 'single', title: 'Unlock this listing', price: 149, badge: null, sub: 'Use when: browsing 1 place', icon: <Zap className="w-5 h-5" /> },
    { id: 'duo', title: 'Share cost with your flatmate', price: 75, badge: 'POPULAR', sub: 'Both students unlock the same listing', icon: <CheckCircle2 className="w-5 h-5" /> },
    { id: 'bundle', title: '3 unlocks to use anytime', price: 349, badge: 'Save Rs 98', sub: 'For serious house hunters', icon: <Zap className="w-5 h-5 fill-current" /> },
    { id: 'week', title: 'Unlimited for 7 days', price: 499, badge: 'BEST VALUE', sub: 'Use during: admission season', icon: <Zap className="w-5 h-5" /> }
  ];

  const getPrice = () => options.find(o => o.id === selectedOption)?.price || 149;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300" onClick={onClose} />
      
      <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-2xl relative overflow-hidden z-10 flex flex-col max-h-[90vh] animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        {/* Header */}
        <div className="flex items-center justify-between p-8 border-b border-slate-100">
          <div>
            <h2 className="text-3xl font-black text-slate-900">Choose how to unlock</h2>
            <p className="text-slate-500 font-medium text-sm mt-1">One-time payment. Contact revealed instantly.</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Options */}
        <div className="p-8 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedOption(opt.id as any)}
                className={`relative text-left p-6 rounded-3xl border-2 transition-all duration-300 ${
                  selectedOption === opt.id 
                    ? 'border-teal-500 bg-teal-50 shadow-xl shadow-teal-600/5 ring-4 ring-teal-500/5' 
                    : 'border-slate-100 hover:border-teal-200 hover:bg-slate-50'
                }`}
              >
                {opt.badge && (
                  <div className={`absolute -top-3 left-6 px-3 py-1 text-[10px] font-black text-white rounded-full uppercase tracking-widest ${opt.id === 'duo' ? 'bg-teal-600' : 'bg-emerald-600'}`}>
                    {opt.badge}
                  </div>
                )}
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${selectedOption === opt.id ? 'bg-white text-teal-600 shadow-sm' : 'bg-slate-100 text-slate-400'}`}>
                    {opt.icon}
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-black text-slate-400 uppercase tracking-widest">Pay Only</div>
                    <div className="font-black text-2xl text-slate-900">Rs {opt.price}</div>
                  </div>
                </div>
                <div className="font-black text-slate-900 text-lg mb-1 leading-tight">{opt.title}</div>
                <div className="text-xs font-medium text-slate-500">{opt.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 bg-slate-50 border-t border-slate-100 mt-auto">
          <button
            onClick={handlePay}
            disabled={loading}
            className="w-full bg-[#0D9488] hover:bg-teal-700 text-white font-black py-5 rounded-[1.5rem] transition-all shadow-xl shadow-teal-600/30 active:scale-95 disabled:opacity-50 text-xl flex items-center justify-center gap-3"
          >
            {loading ? (
              <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>Pay Rs {getPrice() === 75 ? '75' : getPrice()} to reveal <Lock className="w-5 h-5 fill-white" /></>
            )}
          </button>
          
          <div className="flex flex-col items-center gap-4 mt-6">
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <Lock className="w-3.5 h-3.5" /> Secured by Razorpay
            </div>
            <div className="flex items-center gap-6 opacity-30 grayscale grayscale-100">
               <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="" className="h-4 hidden" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/2/24/Visa.svg" alt="" className="h-3" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="" className="h-4" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo.png" alt="" className="h-3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
;
}