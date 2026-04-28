'use client';

import { Video, AlertCircle } from 'lucide-react';

interface VideoPlayerProps {
  videoUrl?: string | null;
  verified?: boolean;
}

export function VideoPlayer({ videoUrl, verified }: VideoPlayerProps) {
  if (verified && videoUrl) {
    // Extract ID from Cloudflare URL if needed
    const streamId = videoUrl.includes('customer-') ? videoUrl.split('/').pop() : videoUrl;

    return (
      <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-slate-900 shadow-2xl border border-slate-800">
        <iframe
          src={`https://customer-v7ps4w3n8f4k8h2z.cloudflarestream.com/${streamId}/iframe?poster=https%3A%2F%2Fcustomer-v7ps4w3n8f4k8h2z.cloudflarestream.com%2F${streamId}%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600`}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="aspect-video bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center p-8 transition-colors hover:bg-slate-100/50">
      <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm mb-6 text-slate-300">
        <Video className="w-10 h-10" />
      </div>
      <h3 className="text-xl font-black text-slate-900 mb-2">Video walkthrough coming soon</h3>
      <p className="text-slate-500 font-medium max-w-xs">
        All listings are video-verified by our team before going live to ensure 100% accuracy.
      </p>
      <div className="mt-6 flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-xl text-xs font-bold border border-amber-100">
        <AlertCircle className="w-4 h-4" /> NestMate Verification Pending
      </div>
    </div>
  );
}