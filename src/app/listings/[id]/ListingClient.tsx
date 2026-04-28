'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { hasUserUnlocked, getLandlordContact } from '@/lib/supabase/listings';
import { Listing, LandlordContact } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { PhotoGallery } from '@/components/listings/PhotoGallery';
import { VideoPlayer } from '@/components/listings/VideoPlayer';
import { ReviewSection } from '@/components/listings/ReviewSection';
import { VisitScheduler } from '@/components/listings/VisitScheduler';
import { UnlockModal } from '@/components/listings/UnlockModal';
import { FlagModal } from '@/components/listings/FlagModal';
import { 
  ShieldCheck, Video, MapPin, Check, X, Phone, User as UserIcon, Heart, Share, 
  ShieldAlert, Navigation, Calendar, Users, AlertTriangle, MessageCircle, Mail,
  Lock, ArrowRight, Zap, Info, Home, Star
} from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { supabase } from '@/lib/supabase/client';

interface ListingClientProps {
  listing: Listing;
}

export default function ListingClient({ listing }: ListingClientProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [showFlagModal, setShowFlagModal] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [landlordContact, setLandlordContact] = useState<LandlordContact | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [localityPosts, setLocalityPosts] = useState<any[]>([]);
  const [contact, setContact] = useState<any>(null);

  useEffect(() => {
    if (user && listing) {
      checkUnlockStatus();
      checkLikeStatus();
      fetchLocalityPosts();
    }
  }, [user, listing]);

  const checkUnlockStatus = async () => {
    if (user && listing) {
      const unlocked = await hasUserUnlocked(user.id, listing.id);
      setHasUnlocked(unlocked);
      
      if (unlocked) {
        const contact = await getLandlordContact(listing.landlord_id);
        setLandlordContact(contact);
        setContact(contact);
      }
    }
  };

  const checkLikeStatus = async () => {
    if (user && listing) {
      const { data } = await supabase
        .from('listing_likes')
        .select('*')
        .eq('user_id', user.id)
        .eq('listing_id', listing.id)
        .single();
      
      setIsLiked(!!data);
    }
  };

  const fetchLocalityPosts = async () => {
    if (listing.locality) {
      const { data: posts } = await supabase
        .from('community_posts')
        .select('*, author:users(full_name, avatar_url)')
        .eq('category', listing.locality)
        .limit(3);
      setLocalityPosts(posts || []);
    }
  };

  const handleLike = async () => {
    if (!user) {
      toast.error('Please login to like listings');
      return;
    }

    try {
      if (isLiked) {
        await supabase
          .from('listing_likes')
          .delete()
          .eq('user_id', user.id)
          .eq('listing_id', listing.id);
        setIsLiked(false);
        toast.success('Removed from likes');
      } else {
        await supabase
          .from('listing_likes')
          .insert({
            user_id: user.id,
            listing_id: listing.id
          });
        setIsLiked(true);
        toast.success('Added to likes');
      }
    } catch (error) {
      toast.error('Something went wrong.');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: listing.title,
          text: `Check out this ${listing.type} in ${listing.locality}`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied!');
    }
  };

  const handleUnlockSuccess = async () => {
    setShowUnlockModal(false);
    setHasUnlocked(true);
    if (listing) {
      const contact = await getLandlordContact(listing.landlord_id);
      setLandlordContact(contact);
      setContact(contact);
    }
    toast.success('Contact details unlocked!');
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20 lg:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-12">
        
        {/* LEFT COLUMN - 60% */}
        <div className="lg:w-[60%] flex flex-col gap-12">
          {/* Photos */}
          <PhotoGallery media={listing.media || []} />
          
          {/* Video Walkthrough */}
          <section id="video-walkthrough" className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Video className="w-7 h-7 text-teal-600" /> Property Walkthrough
            </h2>
            <VideoPlayer videoUrl={listing.video_url} verified={listing.video_verified} />
          </section>

          {/* About */}
          <section className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl text-sm font-black flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Available from {new Date(listing.available_from).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </div>
              <div className="bg-teal-50 text-teal-700 px-4 py-2 rounded-xl text-sm font-black capitalize">
                {listing.type.replace('_', ' ')}
              </div>
            </div>

            <h1 className="text-4xl font-black text-slate-900 mb-8 leading-tight">{listing.title}</h1>
            
            <p className="text-slate-600 text-lg leading-relaxed mb-10 whitespace-pre-wrap">{listing.description}</p>
            
            {/* Landlord Row */}
            <div className="flex items-center gap-5 p-6 bg-slate-50 rounded-3xl border border-slate-100 mb-10">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center overflow-hidden shadow-sm border border-slate-200">
                {listing.landlord_avatar ? (
                  <img src={listing.landlord_avatar} alt={listing.landlord_name} className="w-full h-full object-cover" />
                ) : (
                  <UserIcon className="w-8 h-8 text-slate-300" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-black text-slate-900 text-xl">Listed by {listing.landlord_name || 'Verified Owner'}</h3>
                  {listing.landlord_aadhaar_verified && (
                    <div className="bg-emerald-100 text-emerald-700 p-1 rounded-full" title="Aadhaar Verified">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="text-slate-500 text-sm font-medium">
                  {listing.landlord_aadhaar_verified && <span className="text-emerald-600 font-bold mr-3">✓ Aadhaar Verified</span>}
                  Member since {new Date(listing.created_at).getFullYear()}
                </div>
              </div>
            </div>

            {/* Amenities */}
            <h3 className="text-2xl font-black text-slate-900 mb-8">Amenities</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-12">
              {[
                { key: 'wifi', label: 'WiFi' },
                { key: 'ac', label: 'AC' },
                { key: 'geyser', label: 'Geyser' },
                { key: 'laundry', label: 'Laundry' },
                { key: 'parking', label: 'Parking' },
                { key: 'mess', label: 'Mess' },
                { key: 'tv', label: 'TV' },
                { key: 'fridge', label: 'Fridge' },
                { key: 'washing_machine', label: 'Washing Machine' },
                { key: 'hot_water', label: 'Hot Water' }
              ].map((item) => {
                const isAvailable = (listing.amenities as any)?.[item.key];
                return (
                  <div key={item.key} className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-md group">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 transition-colors ${isAvailable ? 'bg-teal-100 text-teal-600' : 'bg-slate-200 text-slate-400'}`}>
                      {isAvailable ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${isAvailable ? 'text-slate-900' : 'text-slate-400'}`}>
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* House Rules Card */}
            <div className="bg-indigo-50/50 rounded-3xl p-8 border border-indigo-100 mb-12">
              <h3 className="text-xl font-black text-indigo-900 mb-6 flex items-center gap-2">
                <Info className="w-5 h-5" /> House Rules
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-indigo-600">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Gender Preference</div>
                    <div className="font-black text-indigo-900 capitalize">{listing.gender_pref}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-indigo-600">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Diet Preference</div>
                    <div className="font-black text-indigo-900 capitalize">{listing.diet_pref || 'No preference'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-indigo-600">
                    <Lock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Max Occupants</div>
                    <div className="font-black text-indigo-900">{listing.occupants_max} Persons</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Safety Section */}
            <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white mb-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <ShieldCheck className="w-32 h-32" />
              </div>
              <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                <ShieldAlert className="w-7 h-7 text-teal-400" /> Locality Safety Score
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                <div>
                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-6xl font-black leading-none">{listing.safety_score}</span>
                    <span className="text-xl font-bold text-slate-400 mb-1">/ 10</span>
                  </div>
                  <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                    <div 
                      className="bg-teal-400 h-full rounded-full shadow-[0_0_10px_rgba(45,212,191,0.5)]" 
                      style={{ width: `${(listing.safety_score || 0) * 10}%` }}
                    />
                  </div>
                  <div className="mt-3 text-sm font-bold text-slate-400">Based on 140+ student reviews in {listing.locality}</div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                    <span className="font-bold text-slate-300">Female Safety Row</span>
                    <span className="text-2xl font-black text-pink-400">{listing.female_safety_score || '8.2'}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 font-medium">Police Station</span>
                    <span className="font-bold text-teal-400">0.8 km</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 font-medium">Hospital</span>
                    <span className="font-bold text-teal-400">1.2 km</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visit Scheduling */}
            {hasUnlocked && (
              <div className="mb-12">
                <VisitScheduler listingId={listing.id} />
              </div>
            )}

            {/* Reviews */}
            <ReviewSection listingId={listing.id} reviews={listing.reviews} hasUnlocked={hasUnlocked} />
            
            {/* Community Section */}
            <div className="mt-16 pt-16 border-t border-slate-100">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2">What students say about {listing.locality}</h3>
                  <p className="text-slate-500 font-medium text-sm">Real insights from students living nearby.</p>
                </div>
                <Link href={`/community?locality=${listing.locality}`} className="text-teal-600 font-bold hover:underline flex items-center gap-1 text-sm">
                  View community <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {localityPosts.length > 0 ? localityPosts.map(post => (
                  <div key={post.id} className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                        <img src={post.author?.avatar_url || 'https://via.placeholder.com/32'} alt="" />
                      </div>
                      <div className="text-xs font-bold text-slate-700">{post.author?.full_name}</div>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-3 font-medium mb-4">"{post.body}"</p>
                    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <span>{post.upvotes} Upvotes</span>
                    </div>
                  </div>
                )) : (
                  <div className="col-span-3 text-center py-10 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                    <MessageCircle className="w-8 h-8 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-400 font-medium">No community posts yet for this area.</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN - 40% STICKY */}
        <div className="lg:w-[40%]">
          <div className="sticky top-24 space-y-6">
            
            {/* Price Card */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative">
              <div className="mb-8">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-black text-slate-900">Rs {listing.price.toLocaleString()}</span>
                  <span className="text-slate-500 font-bold">/ month</span>
                </div>
                <div className="text-slate-400 font-bold flex items-center gap-2">
                  <span className="bg-slate-100 px-2 py-0.5 rounded text-[10px] uppercase">+ Rs {listing.deposit.toLocaleString()} deposit</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 mb-8 bg-slate-50 p-4 rounded-2xl">
                <div className="flex flex-col items-center flex-1 text-center border-r border-slate-200">
                  <Video className="w-5 h-5 text-emerald-500 mb-1" />
                  <span className="text-[10px] font-black uppercase text-slate-500">Video</span>
                </div>
                <div className="flex flex-col items-center flex-1 text-center border-r border-slate-200">
                  <ShieldCheck className="w-5 h-5 text-blue-500 mb-1" />
                  <span className="text-[10px] font-black uppercase text-slate-500">Aadhaar</span>
                </div>
                <div className="flex flex-col items-center flex-1 text-center">
                  <Star className="w-5 h-5 text-amber-500 mb-1" />
                  <span className="text-[10px] font-black uppercase text-slate-500">4.8 (12)</span>
                </div>
              </div>

              <hr className="border-slate-100 mb-8" />

              {/* Unlock States */}
              {!user ? (
                <div className="space-y-4">
                  <Link href={`/auth?redirect=/listings/${listing.id}`} className="flex items-center justify-center gap-3 w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-slate-900/20 active:scale-95">
                    Login to unlock contact <ArrowRight className="w-5 h-5" />
                  </Link>
                  <p className="text-center text-sm font-bold text-slate-400">One-time Rs 149. No subscription.</p>
                </div>
              ) : !hasUnlocked ? (
                <div className="space-y-6">
                  <button 
                    onClick={() => setShowUnlockModal(true)}
                    className="w-full bg-[#0D9488] hover:bg-teal-700 text-white font-black text-xl py-5 rounded-2xl transition-all shadow-xl shadow-teal-600/30 active:scale-95 flex items-center justify-center gap-3"
                  >
                    <Zap className="w-6 h-6 fill-white" /> Unlock Contact — Rs 149
                  </button>
                  <div className="text-center space-y-3">
                    <p className="text-sm font-bold text-slate-500 flex items-center justify-center gap-2">
                      <Lock className="w-4 h-4" /> Revealed instantly after payment
                    </p>
                    <button onClick={() => setShowUnlockModal(true)} className="text-[#0D9488] font-black hover:underline text-sm decoration-2 underline-offset-4">
                      Sharing with a flatmate? Rs 75 each &rarr;
                    </button>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 opacity-30 grayscale pointer-events-none">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg" alt="Razorpay" className="h-4" />
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-in zoom-in-95 duration-500">
                  <div className="bg-emerald-50 border-2 border-emerald-500/20 rounded-[2rem] p-8 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                      <ShieldCheck className="w-20 h-20 text-emerald-600" />
                    </div>
                    <div className="flex items-center justify-center gap-2 text-emerald-600 font-black mb-6 uppercase tracking-widest text-xs">
                      <Check className="w-4 h-4 stroke-[4]" /> Contact Unlocked
                    </div>
                    <div className="font-black text-slate-900 text-2xl mb-2">{contact?.name || listing.landlord_name}</div>
                    <a href={`tel:${contact?.phone}`} className="inline-flex items-center gap-3 text-3xl font-black text-teal-600 hover:scale-105 transition-transform mb-8">
                      <Phone className="w-8 h-8 fill-teal-600" /> {contact?.phone || '+91 XXXXX XXXXX'}
                    </a>
                    
                    <div className="flex flex-col gap-3">
                      <a href={contact?.whatsapp_link || '#'} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-green-500/20">
                        <MessageCircle className="w-5 h-5 fill-white" /> WhatsApp
                      </a>
                      <button 
                        onClick={() => document.getElementById('visit-scheduler')?.scrollIntoView({ behavior: 'smooth' })}
                        className="flex items-center justify-center gap-3 bg-[#6366F1] hover:bg-indigo-700 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-indigo-500/20"
                      >
                        <Calendar className="w-5 h-5" /> Schedule Visit
                      </button>
                      {contact?.email && (
                        <a href={`mailto:${contact.email}`} className="flex items-center justify-center gap-3 bg-white border-2 border-slate-200 text-slate-600 font-black py-4 rounded-xl hover:bg-slate-50 transition-all">
                          <Mail className="w-5 h-5" /> Email
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 flex items-center justify-between px-2">
                <button onClick={handleLike} className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-rose-500 transition-colors group">
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''} group-hover:fill-rose-500 transition-all`} /> <span>Save</span>
                </button>
                <button onClick={handleShare} className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-teal-600 transition-colors">
                  <Share className="w-5 h-5" /> <span>Share</span>
                </button>
                <button 
                  onClick={() => setShowFlagModal(true)}
                  className="flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-slate-600 transition-colors"
                >
                   ⚑ <span className="underline decoration-dotted">Report listing</span>
                </button>
              </div>
            </div>

            {listing.flag_count > 0 && (
              <div className="bg-amber-50 border-2 border-amber-500/20 text-amber-900 p-6 rounded-3xl flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
                <div>
                  <div className="font-black uppercase tracking-widest text-[10px] mb-1">Warning</div>
                  <p className="text-sm font-bold leading-relaxed">This listing has been flagged by {listing.flag_count} students. We are currently reviewing its accuracy.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Unlock Modal */}
      {showUnlockModal && (
        <UnlockModal 
          isOpen={showUnlockModal} 
          onClose={() => setShowUnlockModal(false)} 
          listingId={listing.id}
          onSuccess={handleUnlockSuccess}
        />
      )}

      {/* Flag Modal */}
      <FlagModal 
        isOpen={showFlagModal} 
        onClose={() => setShowFlagModal(false)} 
        listingId={listing.id}
      />

      {/* Mobile Fixed Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-lg font-bold text-gray-900">₹{listing.price.toLocaleString()}/mo</div>
            <div className="text-sm text-gray-500">{listing.locality}</div>
          </div>
          {!user ? (
            <Link 
              href={`/auth?redirect=/listings/${listing.id}`}
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Login to Unlock
            </Link>
          ) : !hasUnlocked ? (
            <button
              onClick={() => setShowUnlockModal(true)}
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Unlock Contact
            </button>
          ) : (
            <button
              onClick={() => document.getElementById('visit-scheduler')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Schedule Visit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
