'use client';

import { useState } from 'react';
import { Share2, Copy, Check, MessageSquare, Shield } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

export function ParentPortalLink() {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  const token = user?.user_metadata?.parent_portal_token || user?.id; // Fallback to ID for demo
  const shareUrl = `${window.location.origin}/parent/${token}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success('Link copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = () => {
    const text = `Hi Mom/Dad, here is the safety information for the place I moved into on NestMate: ${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-xl shadow-slate-200/50">
      <div className="flex items-start gap-6 mb-8">
        <div className="w-16 h-16 bg-teal-50 rounded-[2rem] flex items-center justify-center shrink-0">
          <Shield className="w-8 h-8 text-teal-600" />
        </div>
        <div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">Keep your parents informed</h3>
          <p className="text-slate-500 font-medium">Share a read-only safety link with your parents to build trust and peace of mind.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={copyToClipboard}
          className="flex-1 flex items-center justify-center gap-3 bg-slate-900 hover:bg-black text-white font-black py-4 rounded-2xl transition-all active:scale-95"
        >
          {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
          {copied ? 'Copied!' : 'Copy Safety Link'}
        </button>
        
        <button
          onClick={shareWhatsApp}
          className="flex-1 flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white font-black py-4 rounded-2xl transition-all active:scale-95"
        >
          <MessageSquare className="w-5 h-5" /> Share on WhatsApp
        </button>
      </div>
      
      <p className="text-center mt-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">
        Private link. Only people with the link can view this.
      </p>
    </div>
  );
}