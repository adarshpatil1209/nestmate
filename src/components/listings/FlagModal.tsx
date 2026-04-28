'use client';

import { useState } from 'react';
import { AlertTriangle, X, Send } from 'lucide-react';
import toast from 'react-hot-toast';

interface FlagModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingId: string;
}

const FLAG_REASONS = [
  { id: 'fake_photos', label: 'Fake photos' },
  { id: 'occupied', label: 'Already occupied' },
  { id: 'no_response', label: 'Landlord not responding' },
  { id: 'safety', label: 'Safety concern' },
  { id: 'incorrect', label: 'Incorrect information' }
];

export function FlagModal({ isOpen, onClose, listingId }: FlagModalProps) {
  const [selectedReason, setSelectedReason] = useState('');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedReason) {
      toast.error('Please select a reason');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/listings/flag', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          listing_id: listingId,
          reason: `${FLAG_REASONS.find(r => r.id === selectedReason)?.label}${details ? ': ' + details : ''}`
        }),
      });

      if (response.ok) {
        toast.success('Thank you for reporting. We\'ll review this.');
        onClose();
        setSelectedReason('');
        setDetails('');
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to submit report');
      }
    } catch (error) {
      console.error('Flag submission error:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" 
        onClick={onClose} 
      />
      
      {/* Modal */}
      <div className="relative bg-white w-full max-w-md mx-4 rounded-[2rem] shadow-2xl p-8 animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Report Listing</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Reason Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">
              What's wrong with this listing?
            </label>
            <div className="space-y-2">
              {FLAG_REASONS.map((reason) => (
                <label key={reason.id} className="flex items-center p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                  <input
                    type="radio"
                    name="reason"
                    value={reason.id}
                    checked={selectedReason === reason.id}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    className="mr-3 text-teal-600 focus:ring-teal-500"
                  />
                  <span className="text-slate-700">{reason.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Additional Details */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Additional details (optional)
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Provide any additional information that might help us review this listing..."
              className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
              rows={4}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !selectedReason}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Submit Report
              </>
            )}
          </button>
        </form>

        {/* Footer Note */}
        <p className="text-xs text-slate-500 text-center mt-4">
          False reports may result in account suspension. Please report responsibly.
        </p>
      </div>
    </div>
  );
}