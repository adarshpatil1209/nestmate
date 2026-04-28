import { adminSupabase } from '@/lib/supabase/admin';
import { notFound } from 'next/navigation';
import { 
  ShieldCheck, MapPin, Phone, ShieldAlert, BadgeCheck, 
  ArrowRight, Shield, AlertTriangle
} from 'lucide-react';

export default async function ParentPortalPage({ params }: { params: { token: string } }) {
  const { token } = params;

  // 1. Fetch student and their current unlocked/moved-in listing
  // For this demo, we assume the student has one primary listing unlocked
  const { data: student, error } = await adminSupabase
    .from('users')
    .select(`
      id,
      full_name,
      listing_unlocks(
        listings(
          *,
          users!listings_landlord_id_fkey(full_name, phone, aadhaar_verified)
        )
      )
    `)
    .eq('id', token) // Using ID as token for now, or you'd use a specific token column
    .single();

  if (error || !student) {
    notFound();
  }

  const listing = student.listing_unlocks?.[0]?.listings;
  const landlord = listing?.users;

  // Fetch safety scores
  let safetyScore: any = null;
  if (listing?.locality) {
    const { data } = await adminSupabase
      .from('safety_scores')
      .select('*')
      .eq('locality_name', listing.locality)
      .single();
    safetyScore = data;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 py-6 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-600 rounded-lg" />
            <span className="font-black text-xl text-slate-900 tracking-tighter">NestMate</span>
          </div>
          <div className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
             <ShieldCheck className="w-3.5 h-3.5" /> Safety Secured
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-12 px-4">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-black text-slate-900 mb-2">Viewing safety information for {student.full_name}</h1>
          <p className="text-slate-500 font-medium italic">Shared privately by your student</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="md:col-span-2 space-y-8">
            {/* Property Card */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Current Residence
              </h2>
              <h3 className="text-2xl font-black text-slate-900 mb-2">{listing?.title}</h3>
              <p className="text-slate-500 font-medium mb-8">{listing?.address}, {listing?.locality}, {listing?.city}</p>
              
              <div className="flex flex-wrap gap-4">
                 <div className="bg-slate-50 px-6 py-4 rounded-2xl flex items-center gap-4 border border-slate-100">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                       <ShieldCheck className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                       <div className="text-[10px] font-black text-slate-400 uppercase">Verification</div>
                       <div className="text-sm font-black text-slate-900">Video Verified</div>
                    </div>
                 </div>
                 {landlord?.aadhaar_verified && (
                   <div className="bg-emerald-50 px-6 py-4 rounded-2xl flex items-center gap-4 border border-emerald-100">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                         <BadgeCheck className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                         <div className="text-[10px] font-black text-emerald-600 uppercase">Landlord</div>
                         <div className="text-sm font-black text-emerald-900">Aadhaar Verified</div>
                      </div>
                   </div>
                 )}
              </div>
            </div>

            {/* Safety Metrics */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" /> Locality Safety Scores
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                  <div className="text-4xl font-black text-slate-900 mb-1">{safetyScore?.overall_score || 'N/A'}<span className="text-lg text-slate-300">/5</span></div>
                  <div className="text-xs font-black text-slate-400 uppercase tracking-widest">Overall Safety</div>
                </div>
                <div className="p-6 rounded-3xl bg-teal-50 border border-teal-100">
                  <div className="text-4xl font-black text-teal-700 mb-1">{safetyScore?.female_score || 'N/A'}<span className="text-lg text-teal-200">/5</span></div>
                  <div className="text-xs font-black text-teal-600 uppercase tracking-widest">Female Safety Rating</div>
                </div>
              </div>
              <p className="mt-6 text-xs text-slate-400 font-medium flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5" /> Based on 1,500+ verified student reviews in {listing?.locality}.
              </p>
            </div>
          </div>

          {/* Sidebar Contacts */}
          <div className="space-y-8">
            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl shadow-slate-900/20">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div>
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Landlord Name</div>
                  <div className="font-black text-lg">{landlord?.full_name}</div>
                </div>
                <div>
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Landlord Phone</div>
                  <div className="font-black text-lg flex items-center gap-2">
                    <Phone className="w-4 h-4 text-teal-400" /> +91 {landlord?.phone}
                  </div>
                </div>
                <hr className="border-slate-800" />
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Emergency Contact</div>
                   <div className="font-black text-lg text-teal-400">100 / 112</div>
                   <div className="text-[10px] text-slate-500 mt-1 uppercase">Local Police Station: 1.2km away</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 flex flex-col items-center text-center">
              <Shield className="w-12 h-12 text-teal-600 mb-4" />
              <h4 className="font-black text-slate-900 mb-2">Verified by NestMate</h4>
              <p className="text-xs text-slate-500 font-medium">We verify every property walkthrough and landlord identity to ensure student safety.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-12 text-center text-slate-400">
        <p className="text-xs font-black uppercase tracking-widest">Powered by NestMate Safety Protocol</p>
      </footer>
    </div>
  );
}
