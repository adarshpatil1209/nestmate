'use client';

import { useState } from 'react';
import { ListingForm } from '@/components/landlord/ListingForm';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewListingPage() {
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/landlord/dashboard" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-600 font-bold mb-8 transition-colors">
          <ChevronLeft className="w-5 h-5" /> Back to Dashboard
        </Link>

        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-black text-slate-900">Add New Property</h1>
            <div className="text-right">
              <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Progress</div>
              <div className="text-teal-600 font-black">Step {step} of {totalSteps}</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="flex gap-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <div 
                key={s} 
                className={`h-3 flex-1 rounded-full transition-all duration-500 ${
                  s <= step ? 'bg-teal-500 shadow-[0_0_15px_rgba(20,184,166,0.4)]' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>
        
        <ListingForm onStepChange={setStep} />
      </div>
    </div>
  );
}