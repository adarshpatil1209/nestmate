import Link from 'next/link';
import { Home, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Col 1 */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-teal-500 mb-4">
              <Home className="w-6 h-6" />
              <span className="font-bold text-xl text-white">NestMate</span>
            </Link>
            <p className="text-sm text-slate-400 mb-6 max-w-xs">
              India's first student-exclusive housing marketplace. Video-verified PGs. Zero broker fees.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Platform</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/listings" className="hover:text-teal-400 transition-colors">Find Room</Link></li>
              <li><Link href="/auth?redirect=/landlord/dashboard" className="hover:text-teal-400 transition-colors">List Property</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-teal-400 transition-colors">How It Works</Link></li>
              <li><Link href="/#pricing" className="hover:text-teal-400 transition-colors">Pricing</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-teal-400 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-teal-400 transition-colors">Contact</Link></li>
              <li><Link href="/help" className="hover:text-teal-400 transition-colors">Help Center</Link></li>
              <li><Link href="/community" className="hover:text-teal-400 transition-colors">Community</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/privacy" className="hover:text-teal-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-teal-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookie" className="hover:text-teal-400 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} NestMate. All rights reserved.</p>
          <p className="mt-4 md:mt-0 flex items-center gap-1">
            Made with <span className="text-red-500">♥</span> for Indian students
          </p>
        </div>
      </div>
    </footer>
  );
}