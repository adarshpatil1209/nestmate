'use client';

import { useState } from 'react';
import { ListingMedia } from '@/types';
import { Image as ImageIcon, Maximize2, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface PhotoGalleryProps {
  media: ListingMedia[];
}

export function PhotoGallery({ media }: PhotoGalleryProps) {
  const photos = media?.filter(m => m.media_type === 'photo') || [];
  const [mainIndex, setMainIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  if (photos.length === 0) {
    return (
      <div className="w-full aspect-[16/9] bg-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-300">
        <ImageIcon className="w-12 h-12 mb-2" />
        <p className="font-bold">No photos available</p>
      </div>
    );
  }

  const nextPhoto = () => setMainIndex((prev) => (prev + 1) % photos.length);
  const prevPhoto = () => setMainIndex((prev) => (prev - 1 + photos.length) % photos.length);

  return (
    <div className="flex flex-col gap-6">
      {/* Main Photo Display */}
      <div className="relative aspect-[16/9] bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-sm group border border-slate-100">
        <img 
          src={photos[mainIndex].url} 
          alt={`Property Photo ${mainIndex + 1}`} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 cursor-zoom-in"
          onClick={() => setIsLightboxOpen(true)}
        />
        
        {/* Photo Count Badge */}
        <div className="absolute bottom-6 right-6 bg-slate-900/80 backdrop-blur-md text-white text-xs font-black px-4 py-2 rounded-xl z-10 flex items-center gap-2 border border-white/10">
          <ImageIcon className="w-3.5 h-3.5" /> {mainIndex + 1} / {photos.length}
        </div>

        {/* Hover Zoom Overlay */}
        <div 
          className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none"
          onClick={() => setIsLightboxOpen(true)}
        >
          <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30 text-white">
            <Maximize2 className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Thumbnails Row */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {photos.map((photo, idx) => (
          <button
            key={photo.id || idx}
            onClick={() => setMainIndex(idx)}
            className={`relative w-[72px] h-[72px] shrink-0 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
              mainIndex === idx 
                ? 'border-teal-500 ring-4 ring-teal-500/10 scale-95' 
                : 'border-transparent opacity-60 hover:opacity-100 hover:scale-105'
            }`}
          >
            <img src={photo.url} alt="Thumbnail" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Basic Lightbox Overlay */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center animate-in fade-in duration-300">
          <button 
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-8 right-8 p-3 text-white/50 hover:text-white bg-white/10 rounded-full transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          
          <button onClick={prevPhoto} className="absolute left-8 p-4 text-white/50 hover:text-white bg-white/5 rounded-full transition-colors">
            <ChevronLeft className="w-10 h-10" />
          </button>
          
          <div className="max-w-[90vw] max-h-[85vh] relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <img src={photos[mainIndex].url} alt="Full screen" className="max-w-full max-h-full object-contain" />
          </div>
          
          <button onClick={nextPhoto} className="absolute right-8 p-4 text-white/50 hover:text-white bg-white/5 rounded-full transition-colors">
            <ChevronRight className="w-10 h-10" />
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white font-black text-sm tracking-widest uppercase opacity-40">
            Image {mainIndex + 1} of {photos.length}
          </div>
        </div>
      )}
    </div>
  );
}