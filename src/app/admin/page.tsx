'use client';

import { useEffect, useState } from 'react';
import { adminSupabase } from '@/lib/supabase/admin';
import {
  Shield,
  Users,
  Unlock,
  DollarSign,
  Home,
  Flag,
  Video,
  CheckCircle,
  XCircle,
  Eye,
  LogOut,
  Loader2,
  RefreshCw,
  ExternalLink,
  CreditCard,
  UserPlus,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface FlaggedListing {
  id: string;
  title: string;
  locality: string;
  status: string;
  flag_count: number;
  landlord_id: string;
  users: { full_name: string; email: string } | null;
  photos?: string[];
}

interface PendingListing {
  id: string;
  title: string;
  locality: string;
  video_url: string | null;
  created_at: string;
  users: { full_name: string; email: string } | null;
}

interface Transaction {
  id: string;
  amount: number;
  student_id: string;
  listing_id: string;
  status: string;
  created_at: string;
  users: { full_name: string; email: string } | null;
  listings: { title: string } | null;
}

interface Signup {
  id: string;
  email: string;
  role: string;
  college_id: string;
  created_at: string;
  colleges: { name: string } | null;
}

// ---------------------------------------------------------------------------
// Stat card
// ---------------------------------------------------------------------------
function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color} mb-4`}>
        {icon}
      </div>
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Admin Dashboard
// ---------------------------------------------------------------------------
export default function AdminPage() {
  // Auth state
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Data state
  const [todayStats, setTodayStats] = useState({
    newUsers: 0,
    unlocks: 0,
    revenue: 0,
    newListings: 0,
  });
  const [flaggedListings, setFlaggedListings] = useState<FlaggedListing[]>([]);
  const [pendingListings, setPendingListings] = useState<PendingListing[]>([]);
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [recentSignups, setRecentSignups] = useState<Signup[]>([]);

  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'nestmate_admin_2024';

  // ---------------------------------------------------------------------------
  // Auth functions
  // ---------------------------------------------------------------------------
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const cookies = document.cookie.split(';');
    const adminCookie = cookies.find(cookie => cookie.trim().startsWith('nm_admin='));
    setAuthed(adminCookie?.split('=')[1] === ADMIN_PASSWORD);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      document.cookie = `nm_admin=${ADMIN_PASSWORD}; path=/; max-age=86400; secure; samesite=strict`;
      setAuthed(true);
    } else {
      setPasswordError('Incorrect password');
    }
  };

  const handleLogout = () => {
    document.cookie = 'nm_admin=; path=/; max-age=0';
    setAuthed(false);
  };

  // ---------------------------------------------------------------------------
  // Data fetching
  // ---------------------------------------------------------------------------
  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const today = new Date().toISOString().split('T')[0];

      // Today's stats
      const [
        { count: newUsers },
        { count: unlocks },
        { count: newListings }
      ] = await Promise.all([
        adminSupabase.from('users').select('*', { count: 'exact', head: true })
          .gte('created_at', today),
        adminSupabase.from('listing_unlocks').select('*', { count: 'exact', head: true })
          .gte('created_at', today),
        adminSupabase.from('listings').select('*', { count: 'exact', head: true })
          .gte('created_at', today)
      ]);

      // Calculate revenue (unlocks × 149 + leads × 70)
      const { data: unlockData } = await adminSupabase
        .from('listing_unlocks')
        .select('unlock_type')
        .gte('created_at', today);

      let revenue = 0;
      unlockData?.forEach(item => {
        if (item.unlock_type === 'single') revenue += 149;
        else if (item.unlock_type === 'duo') revenue += 298;
        else if (item.unlock_type === 'bundle') revenue += 447;
        else if (item.unlock_type === 'week') revenue += 599;
      });

      setTodayStats({
        newUsers: newUsers || 0,
        unlocks: unlocks || 0,
        revenue,
        newListings: newListings || 0,
      });

      // Flagged listings (flag_count >= 3 or status = 'flagged')
      const { data: flaggedData } = await adminSupabase
        .from('listings')
        .select(`
          id, title, locality, status, flag_count, landlord_id, photos,
          users!listings_landlord_id_fkey(full_name, email)
        `)
        .or('flag_count.gte.3,status.eq.flagged')
        .order('flag_count', { ascending: false });

      setFlaggedListings(flaggedData || []);

      // Pending listings (status = 'pending')
      const { data: pendingData } = await adminSupabase
        .from('listings')
        .select(`
          id, title, locality, video_url, created_at,
          users!listings_landlord_id_fkey(full_name, email)
        `)
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      setPendingListings(pendingData || []);

      // Recent transactions (last 20)
      const { data: transactionData } = await adminSupabase
        .from('payments')
        .select(`
          id, amount, student_id, listing_id, status, created_at,
          users!payments_student_id_fkey(full_name, email),
          listings!payments_listing_id_fkey(title)
        `)
        .order('created_at', { ascending: false })
        .limit(20);

      setRecentTransactions(transactionData || []);

      // Recent signups (last 10)
      const { data: signupData } = await adminSupabase
        .from('users')
        .select(`
          id, email, role, college_id, created_at,
          colleges!users_college_id_fkey(name)
        `)
        .order('created_at', { ascending: false })
        .limit(10);

      setRecentSignups(signupData || []);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authed) {
      fetchDashboardData();
    }
  }, [authed]);

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------
  const approveListing = async (id: string) => {
    setActionLoading(id);
    try {
      await adminSupabase
        .from('listings')
        .update({ status: 'live', flag_count: 0 })
        .eq('id', id);
      fetchDashboardData();
    } catch (error) {
      console.error('Error approving listing:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const removeListing = async (id: string) => {
    setActionLoading(id);
    try {
      await adminSupabase
        .from('listings')
        .update({ status: 'flagged' })
        .eq('id', id);
      // TODO: Email landlord
      fetchDashboardData();
    } catch (error) {
      console.error('Error removing listing:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const goLive = async (id: string) => {
    setActionLoading(id);
    try {
      await adminSupabase
        .from('listings')
        .update({ status: 'live' })
        .eq('id', id);
      fetchDashboardData();
    } catch (error) {
      console.error('Error approving listing:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const rejectListing = async (id: string) => {
    setActionLoading(id);
    try {
      await adminSupabase
        .from('listings')
        .update({ status: 'draft' })
        .eq('id', id);
      // TODO: Email landlord
      fetchDashboardData();
    } catch (error) {
      console.error('Error rejecting listing:', error);
    } finally {
      setActionLoading(null);
    }
  };

  // ---------------------------------------------------------------------------
  // Render: Login gate
  // ---------------------------------------------------------------------------
  if (authed === null) return null;

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">NestMate Admin</h1>
            <p className="text-gray-600">Enter password to access dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError('');
                }}
                placeholder="Enter password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                autoFocus
              />
              {passwordError && (
                <p className="text-red-600 text-sm mt-2">{passwordError}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Render: Dashboard
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchDashboardData}
              disabled={loading}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-600 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Today's Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Users className="w-6 h-6 text-blue-600" />}
            label="New users today"
            value={todayStats.newUsers}
            color="bg-blue-50"
          />
          <StatCard
            icon={<Unlock className="w-6 h-6 text-green-600" />}
            label="Unlocks today"
            value={todayStats.unlocks}
            color="bg-green-50"
          />
          <StatCard
            icon={<DollarSign className="w-6 h-6 text-yellow-600" />}
            label="Revenue today"
            value={`₹${todayStats.revenue.toLocaleString()}`}
            color="bg-yellow-50"
          />
          <StatCard
            icon={<Home className="w-6 h-6 text-purple-600" />}
            label="New listings today"
            value={todayStats.newListings}
            color="bg-purple-50"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Flagged Listings */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Flag className="w-5 h-5 text-red-500" />
                Flagged Listings
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Thumbnail</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Locality</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Flags</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Landlord</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {flaggedListings.map((listing) => (
                    <tr key={listing.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        {listing.photos && listing.photos.length > 0 ? (
                          <img
                            src={listing.photos[0]}
                            alt={listing.title}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                            <Home className="w-6 h-6 text-gray-400" />
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900 truncate max-w-xs">
                          {listing.title}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {listing.locality}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          {listing.flag_count}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {listing.users?.full_name || 'Unknown'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <a
                            href={`/listings/${listing.id}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-teal-600 hover:text-teal-700 text-sm font-medium"
                          >
                            <Eye className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => approveListing(listing.id)}
                            disabled={actionLoading === listing.id}
                            className="text-green-600 hover:text-green-700 text-sm font-medium"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => removeListing(listing.id)}
                            disabled={actionLoading === listing.id}
                            className="text-red-600 hover:text-red-700 text-sm font-medium"
                          >
                            Remove
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {flaggedListings.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No flagged listings
                </div>
              )}
            </div>
          </div>

          {/* Pending Listings */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Video className="w-5 h-5 text-yellow-500" />
                Pending Listings
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Thumbnail</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Locality</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Video</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {pendingListings.map((listing) => (
                    <tr key={listing.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Home className="w-6 h-6 text-gray-400" />
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900 truncate max-w-xs">
                          {listing.title}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {listing.locality}
                      </td>
                      <td className="px-6 py-4">
                        {listing.video_url ? (
                          <a
                            href={listing.video_url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        ) : (
                          <span className="text-gray-400 text-sm">No video</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(listing.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => goLive(listing.id)}
                            disabled={actionLoading === listing.id}
                            className="text-green-600 hover:text-green-700 text-sm font-medium"
                          >
                            Go Live
                          </button>
                          <button
                            onClick={() => rejectListing(listing.id)}
                            disabled={actionLoading === listing.id}
                            className="text-red-600 hover:text-red-700 text-sm font-medium"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {pendingListings.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No pending listings
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mt-8">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-500" />
              Recent Transactions
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Listing</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {transaction.id.slice(0, 8)}...
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      ₹{transaction.amount}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {transaction.users?.full_name || 'Unknown'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {transaction.listings?.title || 'Unknown'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        transaction.status === 'success' 
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(transaction.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {recentTransactions.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No recent transactions
              </div>
            )}
          </div>
        </div>

        {/* Recent Signups */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mt-8">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-green-500" />
              Recent Signups
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">College</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentSignups.map((signup) => (
                  <tr key={signup.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {signup.email}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        signup.role === 'student' 
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                        {signup.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {signup.colleges?.name || 'Unknown'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(signup.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {recentSignups.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No recent signups
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}