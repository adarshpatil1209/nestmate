'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Star, ShieldCheck, AlertCircle, Check, Info, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { getListingById } from '@/lib/supabase/listings';

export default function ReviewPage() {
  const params = useParams();
  const listingId = params.id as string;
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  
  const [listing, setListing] = useState<any>(null);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [safetyRating, setSafetyRating] = useState(0);
  const [femaleSafetyRating, setFemaleSafetyRating] = useState(0);
  const [body, setBody] = useState('');
  
  const [confirmStay, setConfirmStay] = useState(false);
  const [confirmDeposit, setConfirmDeposit] = useState(false);
  const [confirmAccuracy, setConfirmAccuracy] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [checkingUnlock, setCheckingUnlock] = useState(true);

  useEffect(() => {
    async function init() {
      if (!isAuthenticated) {
        router.push(`/listings/${listingId}`);
        return;
      }

      // Check if unlocked
      const { data: unlock } = await supabase
        .from('listing_unlocks')
        .select('id')
        .eq('student_id', user?.id)
        .eq('listing_id', listingId)
        .single();
      
      if (!unlock) {
        toast.error('You can only review properties you have unlocked');
        router.push(`/listings/${listingId}`);
        return;
      }

      const listingData = await getListingById(listingId);
      setListing(listingData);
      setCheckingUnlock(false);
    }
    init();
  }, [user, listingId, router, isAuthenticated]);

  if (checkingUnlock) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isFormValid = rating > 0 && safetyRating > 0 && body.trim().length >= 20 && confirmStay && confirmAccuracy;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isFormValid) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      setLoading(true);
      
      // 1. Insert review
      const { error: reviewError } = await supabase.from('reviews').insert({
        listing_id: listingId,
        reviewer_id: user?.id,
        reviewer_name: user?.user_metadata?.full_name || 'Anonymous',
        reviewer_avatar: user?.user_metadata?.avatar_url || '',
        rating,
        body,
        verified_stay: confirmStay,
        metadata: {
          deposit_returned: confirmDeposit,
          photos_accurate: confirmAccuracy,
          safety_rating: safetyRating,
          female_safety_rating: femaleSafetyRating
        }
      });

      if (reviewError) throw reviewError;

      // 2. Update locality safety scores
      if (listing?.locality) {
        // Fetch current scores
        const { data: currentScore } = await supabase
          .from('safety_scores')
          .select('*')
          .eq('locality_name', listing.locality)
          .single();

        if (currentScore) {
          const newCount = (currentScore.review_count || 0) + 1;
          const newOverall = ((currentScore.overall_score * currentScore.review_count) + safetyRating) / newCount;
          
          const updates: any = {
            overall_score: parseFloat(newOverall.toFixed(1)),
            review_count: newCount,
            last_updated: new Date().toISOString()
          };

          if (femaleSafetyRating > 0) {
            const newFemale = ((currentScore.female_score * currentScore.review_count) + femaleSafetyRating) / newCount;
            updates.female_score = parseFloat(newFemale.toFixed(1));
          }

          await supabase
            .from('safety_scores')
            .update(updates)
            .eq('locality_name', listing.locality);
        }
      }
      
      toast.success('Review submitted!');
      router.push(`/listings/${listingId}`);
      
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error('Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  const StarRating = ({ value, onChange, label, sub }: any) => (
    <div className="mb-8">
      <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-2">{label}</label>
      <p className="text-xs text-slate-500 font-medium mb-4">{sub}</p>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="focus:outline-none transition-transform active:scale-90"
          >
            <Star 
              className={`w-10 h-10 transition-all ${
                value >= star 
                  ? 'fill-amber-400 text-amber-400 drop-shadow-sm' 
                  : 'text-slate-200'
              }`} 
            />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => router.back()} className="text-slate-400 font-bold mb-8 hover:text-slate-600 flex items-center gap-2">
           &larr; Back to listing
        </button>

        <div className="bg-white p-12 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="mb-12">
            <h1 className="text-4xl font-black text-slate-900 mb-2">Share your experience</h1>
            <p className="text-slate-500 font-bold text-lg">Reviewing: <span className="text-teal-600">{listing?.title}</span></p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-10">
            <StarRating 
              value={rating} 
              onChange={setRating} 
              label="Overall Property Rating" 
              sub="How was the room, landlord, and amenities?"
            />

            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
              <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <ShieldAlert className="w-6 h-6 text-teal-600" /> Locality Safety
              </h3>
              
              <StarRating 
                value={safetyRating} 
                onChange={setSafetyRating} 
                label="How safe did you feel in this area?" 
                sub="Consider lighting, people, and general vibe at night."
              />

              <StarRating 
                value={femaleSafetyRating} 
                onChange={setFemaleSafetyRating} 
                label="Female safety specifically? (Optional)" 
                sub="Leave blank if not applicable."
              />
            </div>

            <div>
              <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-4">Your Experience</label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="What did you like or dislike? How was the landlord? Any issues with water/power?"
                rows={6}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-[2rem] p-8 outline-none focus:bg-white focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 font-medium text-slate-700 transition-all resize-none"
              />
              <div className="flex justify-between mt-3 px-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Min 20 characters</span>
                <span className={`text-xs font-bold ${body.length >= 20 ? 'text-emerald-500' : 'text-slate-400'}`}>{body.length} / 20</span>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-4">Verifications</label>
              
              {[
                { id: 'stay', label: 'I confirm I stayed at this property', state: confirmStay, set: setConfirmStay, req: true },
                { id: 'deposit', label: 'Landlord returned deposit on time', state: confirmDeposit, set: setConfirmDeposit },
                { id: 'accuracy', label: 'Listing photos were accurate', state: confirmAccuracy, set: setConfirmAccuracy, req: true }
              ].map((check) => (
                <label key={check.id} className={`flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${check.state ? 'bg-teal-50 border-teal-500 shadow-sm' : 'bg-white border-slate-100 hover:border-slate-200'}`}>
                  <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${check.state ? 'bg-teal-500 border-teal-500' : 'bg-white border-slate-300'}`}>
                    {check.state && <Check className="w-4 h-4 text-white stroke-[4]" />}
                  </div>
                  <input 
                    type="checkbox" 
                    className="hidden" 
                    checked={check.state} 
                    onChange={(e) => check.set(e.target.checked)} 
                  />
                  <span className={`font-black text-sm ${check.state ? 'text-teal-900' : 'text-slate-500'}`}>
                    {check.label} {check.req && <span className="text-rose-500 ml-1">*</span>}
                  </span>
                </label>
              ))}
            </div>

            <div className="pt-8 flex flex-col gap-4">
              <button
                type="submit"
                disabled={loading || !isFormValid}
                className="w-full bg-[#0D9488] hover:bg-teal-700 text-white font-black py-6 rounded-[2rem] transition-all shadow-xl shadow-teal-600/30 active:scale-95 disabled:opacity-50 text-xl flex items-center justify-center gap-3"
              >
                {loading ? 'Submitting Review...' : 'Post Review'}
              </button>
              <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
                <Info className="w-3.5 h-3.5" /> Your review helps 1,500+ students find safe housing.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}