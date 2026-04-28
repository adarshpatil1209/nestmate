'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Home, Users, Eye, Wallet, Plus, ChevronRight, Clock, MapPin, Video, 
  AlertCircle, MoreVertical, Edit2, Pause, Play, Trash2, CheckCircle,
  TrendingUp, Calendar
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { getLandlordListings } from '@/lib/supabase/listings';
import { Listing } from '@/types';
import { StatsCard } from '@/components/landlord/StatsCard';
import toast from 'react-hot-toast';
import { supabase } from '@/lib/supabase/client';

export default function LandlordDashboard() {
  const { user, profile, isAuthenticated, role, loading: authLoading } = useAuth();
  const router = useRouter();
  const [listings, setListings] = useState<Listing[]>([]);
  const [upcomingVisits, setUpcomingVisits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && (!isAuthenticated || role !== 'landlord')) {
      router.push('/auth');
    }
  }, [isAuthenticated, role, authLoading, router]);

  useEffect(() => {
    const fetchData = async () => {
      if (user?.id) {
        setLoading(true);
        
        // Fetch listings
        const data = await getLandlordListings(user.id);
        setListings(data || []);
        
        // Fetch upcoming visits
        const { data: visits } = await supabase
          .from('visit_requests')
          .select(`
            *,
            listings!inner(title, locality),
            profiles!inner(full_name, email)
          `)
          .eq('listings.landlord_id', user.id)
          .in('status', ['pending', 'confirmed'])
          .gte('scheduled_date', new Date().toISOString().split('T')[0])
          .order('scheduled_date', { ascending: true })
          .limit(10);
        
        setUpcomingVisits(visits || []);
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const totalLeads = listings.reduce((acc, curr: any) => acc + (curr.lead_count || 0), 0);
  const liveListings = listings.filter(l => l.status === 'live').length;
  const estimatedRevenue = totalLeads * 70; // Rs 70 per lead estimate

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'live' ? 'occupied' : 'live';
    const { error } = await supabase.from('listings').update({ status: newStatus }).eq('id', id);
    if (error) toast.error('Failed to update status');
    else {
      setListings(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
      toast.success(`Property marked as ${newStatus}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this listing? This action cannot be undone.')) {
      const { error } = await supabase.from('listings').delete().eq('id', id);
      if (error) toast.error('Failed to delete listing');
      else {
        setListings(prev => prev.filter(l => l.id !== id));
        toast.success('Listing deleted');
      }
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-slate-900 mb-2">Landlord Dashboard</h1>
            <p className="text-slate-500 font-medium">Welcome back, {profile?.full_name?.split(' ')[0] || 'Partner'}! Manage your student housing portfolio.</p>
          </div>
          <Link 
            href="/landlord/listings/new"
            className="inline-flex items-center justify-center gap-3 bg-[#0D9488] hover:bg-teal-700 text-white font-black py-4 px-8 rounded-2xl transition-all shadow-xl shadow-teal-600/20 active:scale-95"
          >
            <Plus className="w-6 h-6" /> Add New Listing
          </Link>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border-l-8 border-teal-500 border-y border-r border-slate-100">
            <div className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Total Listings</div>
            <div className="text-3xl font-black text-slate-900">{listings.length}</div>
          </div>
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border-l-8 border-emerald-500 border-y border-r border-slate-100">
            <div className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Live Listings</div>
            <div className="text-3xl font-black text-slate-900">{liveListings}</div>
          </div>
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border-l-8 border-indigo-500 border-y border-r border-slate-100">
            <div className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Leads This Month</div>
            <div className="text-3xl font-black text-slate-900">{totalLeads}</div>
          </div>
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border-l-8 border-amber-500 border-y border-r border-slate-100">
            <div className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Est. Revenue</div>
            <div className="text-3xl font-black text-slate-900">Rs {estimatedRevenue.toLocaleString()}</div>
          </div>
        </div>

        {/* Upcoming Visits Section */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden mb-10">
          <div className="p-8 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-900">Upcoming Visits</h2>
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{upcomingVisits.length} Scheduled</span>
          </div>
          <div className="p-8">
            {upcomingVisits.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No upcoming visits</h3>
                <p className="text-slate-500">Students will schedule visits through the platform</p>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingVisits.map((visit) => (
                  <div key={visit.id} className="border border-slate-100 rounded-xl p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                          <span className="font-black text-slate-900">{visit.listings?.title}</span>
                          <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md">
                            {visit.status === 'pending' ? 'Pending' : 'Confirmed'}
                          </span>
                        </div>
                        <div className="text-sm text-slate-600 mb-2">
                          <span className="font-medium">{visit.profiles?.full_name}</span> • {visit.profiles?.email}
                        </div>
                        <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(visit.scheduled_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {visit.time_slot}
                          </span>
                        </div>
                        {visit.notes && (
                          <div className="mt-2 text-sm text-slate-500 italic">Note: {visit.notes}</div>
                        )}
                      </div>
                      <button className="text-teal-600 hover:text-teal-700 font-medium text-sm">
                        Contact
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Listings Table - 65% */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-900">Property Listings</h2>
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{listings.length} Active</span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Property</th>
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Leads</th>
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Views</th>
                      <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {listings.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-8 py-20 text-center">
                          <div className="max-w-xs mx-auto">
                            <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6">
                              <Home className="w-10 h-10 text-slate-200" />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 mb-2">No listings yet</h3>
                            <p className="text-slate-400 text-sm font-medium mb-8">Your first listing is free. Takes only 15 minutes.</p>
                            <Link href="/landlord/listings/new" className="bg-[#0D9488] text-white font-black px-8 py-4 rounded-2xl block">
                              Create Listing
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      listings.map(listing => (
                        <tr key={listing.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100 shadow-sm">
                                {listing.media?.[0]?.url ? (
                                  <img src={listing.media[0].url} alt="" className="w-full h-full object-cover" />
                                ) : (
                                  <Home className="w-6 h-6 text-slate-300 m-3" />
                                )}
                              </div>
                              <div>
                                <div className="font-black text-slate-900 line-clamp-1 max-w-[200px]">{listing.title}</div>
                                <div className="text-xs font-bold text-slate-400 flex items-center gap-1 mt-1">
                                  <MapPin className="w-3 h-3" /> {listing.locality}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <StatusBadge status={listing.status} />
                          </td>
                          <td className="px-8 py-6 text-center font-black text-slate-900">
                            {listing.lead_count || 0}
                          </td>
                          <td className="px-8 py-6 text-center">
                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-tighter">Coming soon</span>
                          </td>
                          <td className="px-8 py-6 text-right relative">
                            <button 
                              onClick={() => setActiveDropdown(activeDropdown === listing.id ? null : listing.id)}
                              className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"
                            >
                              <MoreVertical className="w-5 h-5" />
                            </button>
                            
                            {activeDropdown === listing.id && (
                              <>
                                <div className="fixed inset-0 z-10" onClick={() => setActiveDropdown(null)} />
                                <div className="absolute right-8 top-16 bg-white shadow-2xl rounded-2xl border border-slate-100 p-2 z-20 w-48 text-left animate-in fade-in zoom-in-95 duration-200">
                                  <Link href={`/landlord/listings/${listing.id}/edit`} className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-xl text-sm font-bold text-slate-600 transition-colors">
                                    <Edit2 className="w-4 h-4" /> Edit Details
                                  </Link>
                                  <button 
                                    onClick={() => toggleStatus(listing.id, listing.status)}
                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-xl text-sm font-bold text-slate-600 transition-colors"
                                  >
                                    {listing.status === 'live' ? <><Pause className="w-4 h-4" /> Pause Listing</> : <><Play className="w-4 h-4" /> Activate Listing</>}
                                  </button>
                                  <hr className="my-2 border-slate-100" />
                                  <button 
                                    onClick={() => handleDelete(listing.id)}
                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-rose-50 rounded-xl text-sm font-bold text-rose-600 transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" /> Delete Listing
                                  </button>
                                </div>
                              </>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Panel - 35% */}
          <div className="space-y-8">
            {/* Profile Completion */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-xl font-black text-slate-900 mb-6">Profile Completion</h3>
              <div className="mb-6">
                <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
                  <span>Progress</span>
                  <span className="text-teal-600">65%</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div className="bg-teal-500 h-full w-[65%] rounded-full shadow-[0_0_10px_rgba(45,212,191,0.3)]" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm font-bold text-emerald-600">
                  <CheckCircle className="w-4 h-4" /> Phone Verified
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-slate-400">
                  <div className="w-4 h-4 rounded-full border-2 border-slate-200" /> Aadhaar Verification
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-slate-400">
                  <div className="w-4 h-4 rounded-full border-2 border-slate-200" /> Profile Photo
                </div>
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-indigo-600 p-8 rounded-[2.5rem] shadow-xl shadow-indigo-600/20 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <TrendingUp className="w-20 h-20" />
              </div>
              <h3 className="text-xl font-black mb-6">Tips to get more leads</h3>
              <ul className="space-y-4 text-sm font-medium text-indigo-100">
                <li className="flex gap-3">
                  <span className="text-indigo-300">•</span>
                  Upload a clear video walkthrough
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-300">•</span>
                  Add all amenities accurately
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-300">•</span>
                  Respond to students within 2 hours
                </li>
                <li className="flex gap-3">
                  <span className="text-indigo-300">•</span>
                  Keep listing details updated
                </li>
              </ul>
            </div>

            {/* Upcoming Visits */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <Calendar className="w-6 h-6 text-teal-600" /> Upcoming Visits
              </h3>
              <div className="space-y-6">
                {[
                  { name: 'Rahul S.', time: 'Today, 5:00 PM', status: 'today' },
                  { name: 'Aditi V.', time: 'Tomorrow, 11:30 AM', status: 'tomorrow' }
                ].map((visit, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg ${visit.status === 'today' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                      {visit.name[0]}
                    </div>
                    <div>
                      <div className="font-black text-slate-900">{visit.name}</div>
                      <div className={`text-xs font-bold ${visit.status === 'today' ? 'text-emerald-500' : 'text-slate-400'}`}>
                        {visit.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 font-black rounded-2xl transition-all text-sm">
                View all visit slots
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const configs: any = {
    live: { label: 'Live', color: 'bg-emerald-100 text-emerald-700' },
    draft: { label: 'Draft', color: 'bg-slate-100 text-slate-400' },
    pending: { label: 'Under Review', color: 'bg-amber-100 text-amber-700' },
    flagged: { label: 'Flagged', color: 'bg-rose-100 text-rose-700' },
    occupied: { label: 'Occupied', color: 'bg-blue-100 text-blue-700' }
  };
  const config = configs[status] || configs.draft;
  return (
    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${config.color}`}>
      {config.label}
    </span>
  );
}
;
}