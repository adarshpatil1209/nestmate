'use client';

import { useParams } from 'next/navigation';
import { VideoUploader } from '@/components/landlord/VideoUploader';
import { useEffect, useState } from 'react';
import { getListingById } from '@/lib/supabase/listings';
import { Listing } from '@/types';
import Link from 'next/link';

export default function EditListingPage() {
  const params = useParams();
  const id = params.id as string;
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListing = async () => {
      setLoading(true);
      const data = await getListingById(id);
      setListing(data);
      setLoading(false);
    };
    fetchListing();
  }, [id]);

  if (loading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Manage Property</h1>
            <p className="text-slate-500 font-medium">#{id}</p>
          </div>
          <Link href="/landlord/dashboard" className="text-teal-600 font-medium hover:text-teal-700">Back to Dashboard</Link>
        </div>

        <div className="space-y-8">
          {(!listing?.video_verified) && (
            <div>
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl mb-6 flex items-start gap-3">
                <span className="text-amber-600 font-bold">Action Required:</span>
                <span className="text-amber-800 text-sm">You must upload a continuous video walkthrough of the property to get it verified and live on the platform.</span>
              </div>
              <VideoUploader listingId={id} />
            </div>
          )}

          {listing?.video_verified && (
            <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-3xl text-center">
              <h3 className="text-xl font-bold text-emerald-800 mb-2">Video Verified ✓</h3>
              <p className="text-emerald-700 mb-4">Your property walkthrough has been uploaded and verified.</p>
              <a href={listing.video_url} target="_blank" rel="noreferrer" className="text-emerald-600 font-bold hover:underline">
                View Video
              </a>
            </div>
          )}

          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Current Details</h3>
            <div className="space-y-3 text-slate-600">
              <p><strong className="text-slate-900">Title:</strong> {listing?.title}</p>
              <p><strong className="text-slate-900">Location:</strong> {listing?.address}, {listing?.locality}</p>
              <p><strong className="text-slate-900">Rent:</strong> Rs {listing?.price}/mo</p>
            </div>
            <div className="mt-6 p-4 bg-slate-50 rounded-xl text-center text-sm text-slate-500">
              Editing details after verification requires re-approval.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}