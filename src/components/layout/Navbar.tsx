'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, Menu, Bell, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import MobileNav from './MobileNav';
import { signOut } from '@/lib/supabase/auth';

export default function Navbar() {
  const { isAuthenticated, role, profile } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-teal-600">
            <Home className="w-6 h-6" />
            <span className="font-bold text-xl">NestMate</span>
          </Link>

          {/* Desktop Center Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/listings" className="text-slate-600 hover:text-teal-600 font-medium">Find Room</Link>
            <Link href="/#how-it-works" className="text-slate-600 hover:text-teal-600 font-medium">How It Works</Link>
            <Link href="/community" className="text-slate-600 hover:text-teal-600 font-medium">Community</Link>
          </nav>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <Link href="/auth?redirect=/landlord/dashboard" className="text-slate-600 hover:text-teal-600 font-medium px-4 py-2">
                  List Your Property
                </Link>
                <Link href="/auth" className="bg-teal-600 text-white px-5 py-2 rounded-xl font-medium hover:bg-teal-700 transition-colors">
                  Login
                </Link>
              </>
            ) : role === 'student' ? (
              <div className="flex items-center gap-6">
                <button className="text-slate-500 hover:text-slate-700 relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
                </button>
                <Link href="/student/unlocks" className="text-slate-600 hover:text-teal-600 font-medium">
                  My Unlocks
                </Link>
                <div className="relative">
                  <button 
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold"
                  >
                    {profile?.full_name?.charAt(0) || <UserIcon className="w-4 h-4" />}
                  </button>
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-2">
                      <Link href="/student/profile" className="block px-4 py-2 text-slate-700 hover:bg-slate-50" onClick={() => setDropdownOpen(false)}>My Profile</Link>
                      <Link href="/student/unlocks" className="block px-4 py-2 text-slate-700 hover:bg-slate-50" onClick={() => setDropdownOpen(false)}>My Unlocks</Link>
                      <Link href="/student/saved" className="block px-4 py-2 text-slate-700 hover:bg-slate-50" onClick={() => setDropdownOpen(false)}>Saved Listings</Link>
                      <button onClick={handleSignOut} className="w-full text-left px-4 py-2 text-red-600 hover:bg-slate-50">Logout</button>
                    </div>
                  )}
                </div>
              </div>
            ) : role === 'landlord' ? (
              <div className="flex items-center gap-6">
                <button className="text-slate-500 hover:text-slate-700">
                  <Bell className="w-5 h-5" />
                </button>
                <Link href="/landlord/dashboard" className="text-slate-600 hover:text-teal-600 font-medium">
                  Dashboard
                </Link>
                <div className="relative">
                  <button 
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold"
                  >
                    {profile?.full_name?.charAt(0) || <UserIcon className="w-4 h-4" />}
                  </button>
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-2">
                      <Link href="/landlord/dashboard" className="block px-4 py-2 text-slate-700 hover:bg-slate-50" onClick={() => setDropdownOpen(false)}>My Dashboard</Link>
                      <Link href="/landlord/listings" className="block px-4 py-2 text-slate-700 hover:bg-slate-50" onClick={() => setDropdownOpen(false)}>My Listings</Link>
                      <button onClick={handleSignOut} className="w-full text-left px-4 py-2 text-red-600 hover:bg-slate-50">Logout</button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              // Authenticated but no role yet
              <div className="flex items-center gap-4">
                <button onClick={handleSignOut} className="text-slate-600 hover:text-teal-600 font-medium px-4 py-2">
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="text-slate-600 hover:text-slate-900 p-2"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </div>
      </header>

      <MobileNav 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
      />
    </>
  );
}