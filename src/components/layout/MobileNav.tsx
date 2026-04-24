'use client';

import Link from 'next/link';
import { X, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { signOut } from '@/lib/supabase/auth';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const { isAuthenticated, role, profile } = useAuth();

  if (!isOpen) return null;

  const handleSignOut = async () => {
    await signOut();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end md:hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <span className="font-bold text-xl text-teal-600">NestMate</span>
          <button 
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-4">
          <div className="flex flex-col gap-4">
            <Link href="/listings" onClick={onClose} className="text-lg font-medium text-slate-700 hover:text-teal-600 p-2 rounded-lg hover:bg-teal-50">
              Find Room
            </Link>
            <Link href="/#how-it-works" onClick={onClose} className="text-lg font-medium text-slate-700 hover:text-teal-600 p-2 rounded-lg hover:bg-teal-50">
              How It Works
            </Link>
            <Link href="/community" onClick={onClose} className="text-lg font-medium text-slate-700 hover:text-teal-600 p-2 rounded-lg hover:bg-teal-50">
              Community
            </Link>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100">
            {!isAuthenticated ? (
              <div className="flex flex-col gap-4">
                <Link 
                  href="/auth" 
                  onClick={onClose}
                  className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium text-center hover:bg-teal-700 transition-colors"
                >
                  Login
                </Link>
                <Link 
                  href="/auth?redirect=/landlord/dashboard" 
                  onClick={onClose}
                  className="w-full bg-white text-teal-600 border-2 border-teal-600 py-3 rounded-xl font-medium text-center hover:bg-teal-50 transition-colors"
                >
                  List Your Property
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl mb-2">
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold">
                    {profile?.full_name?.charAt(0) || <UserIcon className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{profile?.full_name || 'User'}</p>
                    <p className="text-sm text-slate-500 capitalize">{role || 'No role yet'}</p>
                  </div>
                </div>

                {role === 'student' && (
                  <>
                    <Link href="/student/profile" onClick={onClose} className="text-slate-600 font-medium p-2 hover:bg-slate-50 rounded-lg">My Profile</Link>
                    <Link href="/student/unlocks" onClick={onClose} className="text-slate-600 font-medium p-2 hover:bg-slate-50 rounded-lg">My Unlocks</Link>
                    <Link href="/student/saved" onClick={onClose} className="text-slate-600 font-medium p-2 hover:bg-slate-50 rounded-lg">Saved Listings</Link>
                  </>
                )}
                
                {role === 'landlord' && (
                  <>
                    <Link href="/landlord/dashboard" onClick={onClose} className="text-slate-600 font-medium p-2 hover:bg-slate-50 rounded-lg">My Dashboard</Link>
                    <Link href="/landlord/listings" onClick={onClose} className="text-slate-600 font-medium p-2 hover:bg-slate-50 rounded-lg">My Listings</Link>
                  </>
                )}

                <button 
                  onClick={handleSignOut}
                  className="w-full text-left text-red-600 font-medium p-2 hover:bg-red-50 rounded-lg mt-2"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}