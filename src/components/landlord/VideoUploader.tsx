'use client';

import { useState, useRef, useEffect } from 'react';
import { 
  UploadCloud, FileVideo, CheckCircle, AlertCircle, X, 
  Camera, Loader2, PlayCircle, ShieldCheck
} from 'lucide-react';
import toast from 'react-hot-toast';
import * as tus from 'tus-js-client';

interface VideoUploaderProps {
  listingId: string;
  onSuccess: (uid: string, url: string) => void;
}

type UploadState = 'idle' | 'uploading' | 'processing' | 'verified' | 'error';

export function VideoUploader({ listingId, onSuccess }: VideoUploaderProps) {
  const [state, setState] = useState<UploadState>('idle');
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [uploadSpeed, setUploadSpeed] = useState('');
  const [timeLeft, setTimeLeft] = useState('');
  const [error, setError] = useState('');
  const [videoUid, setVideoUid] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadRef = useRef<tus.Upload | null>(null);

  // Polling for verification
  useEffect(() => {
    let interval: any;
    if (state === 'processing' && videoUid) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(`/api/video/status/${videoUid}`);
          const data = await res.json();
          if (data.verified) {
            setState('verified');
            onSuccess(videoUid, `https://customer-xxx.cloudflarestream.com/${videoUid}/iframe`);
            clearInterval(interval);
          }
        } catch (e) {
          console.error('Polling error', e);
        }
      }, 10000); // 10s polling
    }
    return () => clearInterval(interval);
  }, [state, videoUid]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      if (selected.size > 500 * 1024 * 1024) { // 500MB
        toast.error('File size must be under 500MB');
        return;
      }
      setFile(selected);
      setError('');
    }
  };

  const startUpload = async () => {
    if (!file) return;

    try {
      setState('uploading');
      
      // 1. Get direct upload URL
      const res = await fetch('/api/video/upload-url', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ listing_id: listingId })
      });
      const { uploadURL, uid } = await res.json();
      
      if (!uploadURL) throw new Error('Failed to get upload URL');
      setVideoUid(uid);

      // 2. TUS Upload
      const upload = new tus.Upload(file, {
        endpoint: uploadURL,
        retryDelays: [0, 3000, 5000, 10000, 20000],
        metadata: {
          filename: file.name,
          filetype: file.type,
        },
        onError: (err) => {
          console.error('Upload failed', err);
          setError(err.message);
          setState('error');
        },
        onProgress: (bytesSent, bytesTotal) => {
          const pct = (bytesSent / bytesTotal * 100).toFixed(0);
          setProgress(parseInt(pct));
          // Speed and time estimation logic would go here
        },
        onSuccess: () => {
          setState('processing');
        },
      });

      uploadRef.current = upload;
      upload.start();

    } catch (err: any) {
      setError(err.message || 'Upload failed');
      setState('error');
    }
  };

  const cancelUpload = () => {
    if (uploadRef.current) {
      uploadRef.current.abort();
    }
    setState('idle');
    setFile(null);
    setProgress(0);
  };

  return (
    <div className="bg-white rounded-[2.5rem] border-2 border-slate-100 p-10">
      
      {state === 'idle' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="bg-amber-50 border-2 border-amber-100 rounded-3xl p-8">
            <h4 className="text-amber-900 font-black flex items-center gap-2 mb-4">
              <Camera className="w-5 h-5" /> Before recording, show:
            </h4>
            <ul className="space-y-2 text-sm font-bold text-amber-800/70">
              <li>1. Entrance door (from outside)</li>
              <li>2. Every room individually</li>
              <li>3. Bathroom and kitchen</li>
              <li>4. Balcony (if any)</li>
              <li>5. Street view from building entrance</li>
            </ul>
            <p className="mt-4 text-[10px] font-black uppercase text-amber-900 tracking-widest bg-amber-200/50 w-fit px-3 py-1 rounded-full">
              Minimum: 3 minutes continuous recording
            </p>
          </div>

          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-4 border-dashed border-slate-100 rounded-[2.5rem] p-16 text-center cursor-pointer hover:border-teal-500 hover:bg-teal-50 transition-all group"
          >
            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-teal-100 transition-colors">
              <UploadCloud className="w-10 h-10 text-slate-300 group-hover:text-teal-600" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">Upload property walkthrough</h3>
            <p className="text-slate-400 font-medium">Click to upload or drag video here</p>
            <p className="mt-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">MP4 or MOV • Max 500MB</p>
            
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="video/*" 
              className="hidden" 
            />
          </div>

          {file && (
            <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-4">
                <PlayCircle className="w-8 h-8 text-teal-600" />
                <div>
                  <div className="font-black text-slate-900 text-sm line-clamp-1">{file.name}</div>
                  <div className="text-xs font-bold text-slate-400">{(file.size / (1024 * 1024)).toFixed(1)} MB</div>
                </div>
              </div>
              <button onClick={startUpload} className="bg-[#0D9488] text-white font-black px-8 py-3 rounded-xl shadow-lg shadow-teal-600/20 active:scale-95 transition-all">
                Start Upload
              </button>
            </div>
          )}
        </div>
      )}

      {state === 'uploading' && (
        <div className="text-center py-12 animate-in zoom-in-95 duration-500">
          <div className="relative w-32 h-32 mx-auto mb-8">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
              <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={377} strokeDashoffset={377 - (377 * progress) / 100} className="text-teal-500 transition-all duration-500" strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-black text-2xl text-slate-900">
              {progress}%
            </div>
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">Uploading Walkthrough...</h3>
          <div className="flex items-center justify-center gap-6 text-xs font-black text-slate-400 uppercase tracking-widest mb-10">
            <span>2.3 MB/s</span>
            <span>~2 minutes left</span>
          </div>
          <div className="bg-rose-50 text-rose-600 p-4 rounded-2xl inline-flex items-center gap-3 font-bold text-sm mb-10">
            <AlertCircle className="w-4 h-4" /> ⚠ Do not close this page
          </div>
          <button onClick={cancelUpload} className="block mx-auto text-slate-400 font-black hover:text-slate-600 underline">
            Cancel Upload
          </button>
        </div>
      )}

      {state === 'processing' && (
        <div className="text-center py-16 animate-in fade-in duration-500">
          <div className="w-24 h-24 bg-teal-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 relative">
             <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">Processing video...</h3>
          <p className="text-slate-500 font-medium max-w-xs mx-auto">We're checking duration and quality. This usually takes 2-5 minutes.</p>
        </div>
      )}

      {state === 'verified' && (
        <div className="text-center py-16 animate-in zoom-in duration-500 bg-emerald-50 rounded-[2rem] border-2 border-emerald-100">
          <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-500/10">
             <ShieldCheck className="w-12 h-12 text-emerald-500" />
          </div>
          <h3 className="text-3xl font-black text-slate-900 mb-2">Video Verified ✓</h3>
          <p className="text-emerald-700 font-bold max-w-xs mx-auto">Your listing will go live within 2 hours after final approval.</p>
        </div>
      )}

      {state === 'error' && (
        <div className="text-center py-16 animate-in shake duration-500">
          <div className="w-24 h-24 bg-rose-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
             <X className="w-12 h-12 text-rose-500" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">Upload Failed</h3>
          <p className="text-rose-600 font-bold mb-8">{error || 'Something went wrong. Please try again.'}</p>
          <button onClick={() => setState('idle')} className="bg-slate-900 text-white font-black px-10 py-4 rounded-2xl shadow-xl active:scale-95 transition-all">
            Try Again
          </button>
        </div>
      )}

    </div>
  );
}