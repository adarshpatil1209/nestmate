'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { setUserRole } from '@/lib/supabase/auth';
import { GraduationCap, Building } from 'lucide-react';
import toast from 'react-hot-toast';
import { supabase } from '@/lib/supabase/client';

export default function RoleSelectPage() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<'student' | 'landlord' | null>(null);
  const [phone, setPhone] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [colleges, setColleges] = useState<{ id: string; name: string }[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth');
    } else if (!loading && profile?.role) {
      // User already has a role
      router.push(profile.role === 'student' ? '/listings' : '/landlord/dashboard');
    }
  }, [user, profile, loading, router]);

  useEffect(() => {
    if (selectedRole === 'student') {
      const fetchColleges = async () => {
        const { data } = await supabase.from('colleges').select('id, name');
        if (data) {
          setColleges(data);
        }
      };
      fetchColleges();
    }
  }, [selectedRole]);

  const handleSubmit = async () => {
    if (!selectedRole || !user) return;
    if (selectedRole === 'landlord' && !phone) {
      toast.error('Phone number is required for landlords');
      return;
    }

    try {
      setSubmitting(true);
      await setUserRole(user.id, selectedRole, selectedRole === 'student' ? collegeName : undefined, phone);
      toast.success('Setup completed!');
      router.push(selectedRole === 'student' ? '/listings' : '/landlord/dashboard');
    } catch (error) {
      toast.error('Failed to complete setup');
      console.error(error);
      setSubmitting(false);
    }
  };

  if (loading || !user || profile?.role) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">How do you want to use NestMate?</h2>
          <p className="mt-4 text-lg text-slate-600">Choose your role to continue</p>
        </div>

        {!selectedRole ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => setSelectedRole('student')}
              className="bg-white p-8 rounded-2xl shadow-md border-2 border-transparent hover:border-teal-500 hover:shadow-lg transition-all text-left flex flex-col items-center group"
            >
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-teal-100 transition-colors">
                <GraduationCap className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">I'm a Student</h3>
              <p className="text-slate-500 text-center mb-6">Find verified PGs near your college</p>
              <div className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium text-center">
                Continue as Student
              </div>
            </button>

            <button
              onClick={() => setSelectedRole('landlord')}
              className="bg-white p-8 rounded-2xl shadow-md border-2 border-transparent hover:border-teal-500 hover:shadow-lg transition-all text-left flex flex-col items-center group"
            >
              <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-100 transition-colors">
                <Building className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">I'm a Landlord</h3>
              <p className="text-slate-500 text-center mb-6">List your property, get verified leads</p>
              <div className="w-full border-2 border-teal-600 text-teal-600 py-3 rounded-xl font-medium text-center">
                Continue as Landlord
              </div>
            </button>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md mx-auto">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <button 
                onClick={() => setSelectedRole(null)}
                className="text-slate-400 hover:text-slate-600 mr-2"
              >
                ← Back
              </button>
              Setup {selectedRole === 'student' ? 'Student' : 'Landlord'} Profile
            </h3>

            {selectedRole === 'student' && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">Your College</label>
                <select
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                >
                  <option value="">Select your college</option>
                  {colleges.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Phone Number {selectedRole === 'landlord' && <span className="text-red-500">*</span>}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91"
                className="w-full border border-slate-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
              />
              <p className="text-xs text-slate-500 mt-1">
                {selectedRole === 'landlord' ? 'Required for students to contact you.' : 'Optional, used for updates.'}
              </p>
            </div>

            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full bg-teal-600 text-white font-medium py-3 rounded-xl hover:bg-teal-700 transition-colors disabled:opacity-50"
            >
              {submitting ? 'Saving...' : 'Complete Setup'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}