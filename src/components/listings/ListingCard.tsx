'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Video, ShieldAlert, Wifi, Wind, Flame, Users, Beaker as Parking, MapPin, ChevronRight, ShieldCheck, Heart } from 'lucide-react';
import { Listing } from '@/types';
import toast from 'react-hot-toast';

/**
 * TASK 3: ListingCard component
 */

interface ListingCardProps {
  listing?: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const router = useRouter();
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Mock data if no listing provided (for homepage preview)
  const l = listing || {
    id: '123',
    title: 'Sunny Private Room in Baner',
    locality: 'Baner',
    distance_km: 1.2,
    price: 8500,
    deposit: 15000,
    safety_score: 8.2,
    female_safety_score: 7.9,
    gender_pref: 'any',
    video_verified: true,
    featured: true,
    type: 'private_pg',
    amenities: { wifi: true, ac: true, geyser: true },
    media: [{ url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800' }]
  } as any as Listing;

  const photoUrl = l.media?.[0]?.url || 'https://via.placeholder.com/800x600?text=No+Photo';

  const handleCardClick = () => {
    router.push(`/listings/${l.id}`);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Get current saved listings from localStorage
    const saved = localStorage.getItem('savedListings');
    const savedListings = saved ? JSON.parse(saved) : [];
    
    if (isBookmarked) {
      // Remove from saved
      const updated = savedListings.filter((id: string) => id !== l.id);
      localStorage.setItem('savedListings', JSON.stringify(updated));
      setIsBookmarked(false);
    } else {
      // Add to saved
      const updated = [...savedListings, l.id];
      localStorage.setItem('savedListings', JSON.stringify(updated));
      setIsBookmarked(true);
      toast.success('Listing saved to bookmarks');
    }
  };

  // Check if already bookmarked on mount
  useEffect(() => {
    const saved = localStorage.getItem('savedListings');
    if (saved) {
      const savedListings = JSON.parse(saved);
      setIsBookmarked(savedListings.includes(l.id));
    }
  }, [l.id]);

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-100 flex flex-col group overflow-hidden cursor-pointer relative"
    >
      {/* Photo Section */}
      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
        <Image 
          src={photoUrl} 
          alt={l.title} 
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110" 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy" 
        />
        
        {/* Overlays */}
        {l.video_verified && (
          <div className="absolute top-4 left-4 bg-[#10B981] text-white text-xs font-black px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-lg z-20 backdrop-blur-sm">
            <Video className="w-3.5 h-3.5" /> VIDEO
          </div>
        )}
        
        {l.featured && (
          <div className="absolute top-4 right-4 bg-[#0D9488] text-white text-xs font-black px-2.5 py-1.5 rounded-lg shadow-lg z-20">
            FEATURED
          </div>
        )}

        {/* Bookmark Button */}
        <button
          onClick={handleBookmark}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg z-20 hover:bg-white transition-colors group"
        >
          <Heart className={`w-5 h-5 ${isBookmarked ? 'fill-rose-500 text-rose-500' : 'text-slate-600 group-hover:text-rose-500'} transition-colors`} />
        </button>

        <div className="absolute bottom-4 left-4 bg-slate-900/60 text-white text-xs font-bold px-3 py-2 rounded-xl backdrop-blur-md z-20 capitalize flex items-center gap-1.5">
          <Users className="w-3 h-3" /> {l.gender_pref === 'any' ? 'Any Gender' : `${l.gender_pref} Only`}
        </div>

        {l.distance_km && (
          <div className="absolute bottom-4 right-4 bg-slate-900/80 text-white text-xs font-bold px-3 py-2 rounded-xl backdrop-blur-md z-20 flex items-center gap-1.5 shadow-xl">
            <MapPin className="w-3 h-3 text-teal-400" /> {l.distance_km} km
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 truncate text-lg mb-1 leading-tight">{l.title}</h3>
        <p className="text-slate-500 text-sm font-medium mb-4 flex items-center gap-1">
          <span className="text-slate-900 font-bold">{l.locality}</span>
          <span className="text-slate-300">·</span>
          <span>{l.distance_km ? `${l.distance_km} km from college` : 'Near college'}</span>
        </p>

        {/* Safety Score Row */}
        <div className="flex items-center gap-3 mb-5">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-black text-white shadow-inner ${l.safety_score >= 7 ? 'bg-[#10B981]' : l.safety_score >= 4 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'}`}>
            {Math.round(l.safety_score * 10) / 10}
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-black text-slate-900">Safety: {l.safety_score}/10</span>
            {l.female_safety_score && (
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                ♀ Female Safety: <span className="text-pink-500">{l.female_safety_score}</span>
              </span>
            )}
          </div>
        </div>

        {/* Price Row */}
        <div className="mb-6 flex items-baseline gap-2">
          <span className="text-2xl font-black text-[#0F172A]">Rs {l.price.toLocaleString()}</span>
          <span className="text-sm text-slate-400 font-medium">/mo</span>
          <span className="ml-auto text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
            Deposit: Rs {l.deposit.toLocaleString()}
          </span>
        </div>

        {/* Amenity Icons */}
        <div className="flex items-center gap-3 mb-6">
          {l.amenities?.wifi && (
            <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors" title="WiFi">
              <Wifi className="w-4 h-4" />
            </div>
          )}
          {l.amenities?.ac && (
            <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors" title="AC">
              <Wind className="w-4 h-4" />
            </div>
          )}
          {l.amenities?.geyser && (
            <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors" title="Geyser">
              <Flame className="w-4 h-4" />
            </div>
          )}
          <div className="text-xs font-bold text-slate-400 ml-1">
            +2 more
          </div>
        </div>

        <button className="mt-auto w-full border-2 border-teal-600 text-teal-600 font-black py-3 rounded-2xl group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 flex items-center justify-center gap-2">
          View Details <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}