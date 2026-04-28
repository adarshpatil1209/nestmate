'use client';

import { useState } from 'react';
import { Review } from '@/types';
import { Star, ShieldCheck, MessageSquare, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

interface ReviewSectionProps {
  listingId: string;
  reviews?: Review[];
  hasUnlocked?: boolean;
}

export function ReviewSection({ listingId, reviews = [], hasUnlocked = false }: ReviewSectionProps) {
  const { role } = useAuth();
  const [expanded, setExpanded] = useState(false);
  
  const displayReviews = expanded ? reviews : reviews.slice(0, 5);

  return (
    <div className="mt-16 pt-16 border-t border-slate-100">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h3 className="text-2xl font-black text-slate-900 mb-1">Reviews ({reviews.length})</h3>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-amber-400">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current opacity-50" />
            </div>
            <span className="text-sm font-black text-slate-900">4.8 / 5</span>
          </div>
        </div>
        
        {hasUnlocked && role === 'student' && (
          <Link 
            href={`/listings/${listingId}/review`}
            className="bg-white border-2 border-slate-200 text-slate-600 font-black px-6 py-3 rounded-2xl hover:bg-slate-50 transition-all active:scale-95 text-sm"
          >
            Write a review
          </Link>
        )}
      </div>

      {reviews.length === 0 ? (
        <div className="bg-slate-50 p-12 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
            <MessageSquare className="w-8 h-8 text-slate-300" />
          </div>
          <p className="text-slate-500 font-bold mb-4">No reviews yet for this property.</p>
          {hasUnlocked && role === 'student' ? (
            <Link href={`/listings/${listingId}/review`} className="bg-teal-600 text-white font-black px-8 py-4 rounded-2xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20 active:scale-95 inline-block">
              Be the first to review
            </Link>
          ) : (
            <p className="text-xs text-slate-400 font-medium">Only students who have unlocked the contact can leave a review.</p>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-8">
            {displayReviews.map((review) => (
              <div key={review.id} className="group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center font-black text-white text-lg shadow-lg shadow-slate-900/20 overflow-hidden">
                      {review.reviewer_avatar ? (
                        <img src={review.reviewer_avatar} alt="" className="w-full h-full object-cover" />
                      ) : (
                        review.reviewer_name?.charAt(0)
                      )}
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 flex items-center gap-2">
                        {review.reviewer_name}
                        {review.verified_stay && (
                          <span className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 uppercase tracking-widest">
                            <ShieldCheck className="w-3 h-3 stroke-[3]" /> Verified
                          </span>
                        )}
                      </h4>
                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-current' : 'text-slate-200'}`} />
                          ))}
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          {new Date(review.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="pl-16">
                  <p className="text-slate-600 font-medium leading-relaxed bg-slate-50 p-6 rounded-3xl border border-slate-100 group-hover:bg-white group-hover:shadow-xl group-hover:shadow-slate-100 transition-all duration-300">
                    "{review.body}"
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {reviews.length > 5 && !expanded && (
            <button 
              onClick={() => setExpanded(true)}
              className="w-full py-5 bg-white border-2 border-slate-100 text-slate-600 font-black rounded-3xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2 group"
            >
              Show all {reviews.length} reviews <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}