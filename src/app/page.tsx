'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, ShieldCheck, UserCheck, Video, MapPin, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { ListingCard } from '@/components/listings/ListingCard';

/**
 * TASK 2: HOMEPAGE
 */

export default function HomePage() {
  const router = useRouter();
  const [colleges, setColleges] = useState<{ id: string; name: string }[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollege, setSelectedCollege] = useState<any>(null);
  const [budget, setBudget] = useState('');
  const [type, setType] = useState('');
  const [showAutocomplete, setShowAutocomplete] = useState(false);

  useEffect(() => {
    const fetchColleges = async () => {
      const { data } = await supabase.from('colleges').select('id, name');
      if (data) setColleges(data);
    };
    fetchColleges();
  }, []);

  const filteredColleges = searchQuery.length > 0 
    ? colleges.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (selectedCollege) params.set('college', selectedCollege.id);
    if (budget) params.set('budget', budget);
    if (type) params.set('type', type);
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* SECTION 1: HERO */}
      <section className="w-full bg-white py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-black text-[#0F172A] leading-tight mb-4">
            Find your room near college.
          </h1>
          <h2 className="text-4xl md:text-5xl font-black text-[#0F172A] mb-8">
            No brokers. No fake listings.
          </h2>
          <p className="text-xl text-[#64748B] mb-12 max-w-2xl mx-auto leading-relaxed">
            Video-verified PGs and flats. <br />
            Aadhaar-verified landlords. <br />
            Pay Rs 149 once to unlock contact.
          </p>

          <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 mb-10 max-w-3xl mx-auto text-left relative z-30">
            {/* Row 1 - College Input */}
            <div className="mb-4 relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search your college..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowAutocomplete(true);
                }}
                onFocus={() => setShowAutocomplete(true)}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-lg"
              />
              {showAutocomplete && filteredColleges.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white shadow-xl rounded-xl mt-2 border border-slate-100 overflow-hidden z-40">
                  {filteredColleges.map(c => (
                    <button 
                      key={c.id}
                      onClick={() => {
                        setSelectedCollege(c);
                        setSearchQuery(c.name);
                        setShowAutocomplete(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 border-b border-slate-50 last:border-0 flex items-center gap-2"
                    >
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span className="font-medium text-slate-700">{c.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Row 2 - Dropdowns & Button */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-4">
              <select 
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none appearance-none font-medium text-slate-700"
              >
                <option value="">Any Budget</option>
                <option value="5000">Under 5k</option>
                <option value="8000">5k-8k</option>
                <option value="12000">8k-12k</option>
                <option value="12001">12k+</option>
              </select>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none appearance-none font-medium text-slate-700"
              >
                <option value="">Any Type</option>
                <option value="shared_pg">Shared PG</option>
                <option value="private_pg">Private PG</option>
                <option value="shared_flat">Flat</option>
                <option value="hostel">Hostel</option>
              </select>

              <button 
                onClick={handleSearch}
                className="md:col-span-2 w-full bg-[#0D9488] hover:bg-teal-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-teal-600/20 active:scale-[0.98]"
              >
                Search Rooms
              </button>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm font-bold text-[#64748B]">
            <span className="flex items-center gap-2">✓ Video verified</span>
            <span className="flex items-center gap-2">✓ Zero broker</span>
            <span className="flex items-center gap-2">✓ Aadhaar landlords</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST STATS BAR */}
      <section className="bg-[#0D9488] py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-teal-800/30 rounded-full flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl md:text-4xl font-black mb-1">1,200+</div>
            <div className="text-teal-50 font-medium uppercase tracking-wider text-[10px]">Verified Listings</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-teal-800/30 rounded-full flex items-center justify-center mb-4">
              <Video className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl md:text-4xl font-black mb-1">100%</div>
            <div className="text-teal-50 font-medium uppercase tracking-wider text-[10px]">Video Walkthrough</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-teal-800/30 rounded-full flex items-center justify-center mb-4">
              <UserCheck className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl md:text-4xl font-black mb-1">Rs 0</div>
            <div className="text-teal-50 font-medium uppercase tracking-wider text-[10px]">Broker Fee</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-teal-800/30 rounded-full flex items-center justify-center mb-4">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl md:text-4xl font-black mb-1">4.8★</div>
            <div className="text-teal-50 font-medium uppercase tracking-wider text-[10px]">Avg Safety Score</div>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS */}
      <section className="bg-[#F8FAFC] py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-black text-slate-900 mb-16">Finding your room in 3 steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 text-left">
              <div className="text-5xl font-black text-[#6366F1] mb-6">01</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Search & Filter</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Filter by budget, distance from college, amenities. See only video-verified listings.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 text-left">
              <div className="text-5xl font-black text-[#6366F1] mb-6">02</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Watch Video Walkthrough</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Every listing shows a landlord-recorded 3-minute walkthrough. No fake photos. Ever.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 text-left">
              <div className="text-5xl font-black text-[#6366F1] mb-6">03</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Unlock Contact — Rs 149</h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                Pay once to get landlord's number directly. No subscription. No broker commission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED LISTINGS */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-black text-slate-900 mb-12">Listings near popular colleges</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            <ListingCard />
            <ListingCard />
            <ListingCard />
          </div>
          <Link href="/listings" className="inline-flex items-center gap-2 px-8 py-3 border-2 border-[#0D9488] text-[#0D9488] font-bold rounded-xl hover:bg-teal-50 transition-all">
            Browse all listings <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* SECTION 5: SAFETY FEATURE */}
      <section className="bg-[#F8FAFC] py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="bg-slate-200 rounded-3xl aspect-[4/3] flex items-center justify-center text-slate-400 overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200" alt="Student using NestMate" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-4xl font-black text-slate-900 mb-8">Built for student safety</h2>
            <div className="space-y-4 mb-12">
              {[
                "Safety scores for every locality",
                "Aadhaar-verified landlord identity",
                "Verified resident reviews only",
                "Emergency SOS → notifies parents instantly"
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#0D9488]" />
                  <span className="text-slate-700 text-xl font-medium">{point}</span>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
              <h3 className="text-2xl font-black text-slate-900 mb-4">Parent Portal section:</h3>
              <p className="text-slate-600 mb-8 text-lg font-medium">
                "Show parents you're safe."<br/>
                "Share a read-only link with your parents 
                showing your listing address, landlord identity, 
                and locality safety score."
              </p>
              <button className="bg-[#6366F1] text-white px-8 py-4 rounded-xl font-black text-lg transition-transform hover:scale-105 active:scale-95">
                See how it works
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: COMPETITOR COMPARISON TABLE */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-black text-slate-900 text-center mb-16">Why NestMate vs others</h2>
          <div className="overflow-x-auto rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-6 font-black text-slate-900 text-lg">Feature</th>
                  <th className="p-6 bg-[#0D9488]/10 text-[#0D9488] font-black text-center text-lg">NestMate</th>
                  <th className="p-6 font-bold text-slate-500 text-center">Brokers</th>
                  <th className="p-6 font-bold text-slate-500 text-center">NoBroker</th>
                  <th className="p-6 font-bold text-slate-500 text-center">Zolo</th>
                </tr>
              </thead>
              <tbody className="text-slate-600 font-medium">
                {[
                  ["Video verification", "✓", "✗", "✗", "✗"],
                  ["Zero broker fee", "✓", "✗", "✓", "✓"],
                  ["Student-only focus", "✓", "✗", "✗", "partial"],
                  ["Rs 3k-8k budget", "✓", "✓", "✗", "partial"],
                  ["Aadhaar landlords", "✓", "✗", "✗", "✗"],
                  ["Pay per use", "✓", "✗", "✗", "✗"],
                  ["Safety scores", "✓", "✗", "✗", "✗"]
                ].map(([feature, nest, brokers, nobroker, zolo], idx) => (
                  <tr key={idx} className="border-b border-slate-50 last:border-0">
                    <td className="p-6 text-slate-900 font-bold">{feature}</td>
                    <td className="p-6 bg-[#0D9488]/5 text-[#0D9488] font-black text-center text-xl">{nest}</td>
                    <td className="p-6 text-center text-xl">{brokers}</td>
                    <td className="p-6 text-center text-xl">{nobroker}</td>
                    <td className="p-6 text-center text-xl">{zolo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 7: LANDLORD CTA */}
      <section className="bg-[#0D9488] py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8">Are you a PG owner or landlord?</h2>
          <p className="text-teal-100 text-xl mb-12 leading-relaxed font-medium">
            List free. Get verified student leads.<br />
            Rs 70 per lead only when students contact you.
          </p>
          <Link href="/auth?role=landlord" className="inline-flex items-center gap-3 bg-white text-[#0D9488] font-black py-5 px-10 rounded-2xl hover:bg-slate-50 transition-all shadow-2xl hover:-translate-y-1 active:translate-y-0 text-xl">
            List Your Property Free <ChevronRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

    </div>
  );
}