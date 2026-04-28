'use client';

import { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';

interface VisitSchedulerProps {
  listingId: string;
}

const TIME_SLOTS = [
  { id: 'morning', label: 'Morning (9 AM - 12 PM)', value: '09:00-12:00' },
  { id: 'afternoon', label: 'Afternoon (12 PM - 5 PM)', value: '12:00-17:00' },
  { id: 'evening', label: 'Evening (5 PM - 8 PM)', value: '17:00-20:00' }
];

export function VisitScheduler({ listingId }: VisitSchedulerProps) {
  const { user } = useAuth();
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [scheduled, setScheduled] = useState(false);

  // Tomorrow's date for min value
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const handleSchedule = async () => {
    if (!user) {
      toast.error('Please login to continue.');
      return;
    }

    if (!date || !timeSlot) {
      toast.error('Please select date and time slot');
      return;
    }

    try {
      setLoading(true);
      
      // Insert visit request
      const response = await fetch('/api/listings/visit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          listing_id: listingId,
          scheduled_date: date,
          time_slot: timeSlot,
          notes: notes.trim()
        }),
      });

      if (response.ok) {
        setScheduled(true);
        toast.success('Visit scheduled! Check your email.');
        setDate('');
        setTimeSlot('');
        setNotes('');
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to schedule visit');
      }
    } catch (error) {
      console.error('Visit scheduling error:', error);
      toast.error('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  if (scheduled) {
    return (
      <div className="bg-emerald-50 p-8 rounded-[2rem] border-2 border-emerald-100 text-center animate-in zoom-in-95 duration-500">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <CheckCircle2 className="w-8 h-8 text-emerald-500" />
        </div>
        <h3 className="text-xl font-black text-slate-900 mb-2">Visit Scheduled!</h3>
        <p className="text-slate-600 font-medium text-sm mb-6">
          You're all set for <strong>{new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</strong> at <strong>{TIME_SLOTS.find(slot => slot.value === timeSlot)?.label}</strong>.
        </p>
        <button onClick={() => setScheduled(false)} className="text-emerald-700 font-black text-sm hover:underline">
          Reschedule visit
        </button>
      </div>
    );
  }

  return (
    <div id="visit-scheduler" className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
      <h3 className="text-2xl font-black text-slate-900 mb-2">Schedule a Visit</h3>
      <p className="text-slate-500 font-medium mb-8 text-sm">Pick a time to see the property in person. It's free!</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
            <CalendarIcon className="w-3 h-3" /> Select Date
          </label>
          <input
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 font-bold text-slate-900 transition-all"
          />
        </div>
        
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
            <Clock className="w-3 h-3" /> Select Time Slot
          </label>
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 font-bold text-slate-900 transition-all appearance-none"
          >
            <option value="">Choose a slot</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot.id} value={slot.value}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Notes Section */}
      <div className="mb-8">
        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">
          Additional Notes (Optional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any specific questions or requirements for the visit..."
          className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 font-medium text-slate-900 resize-none transition-all"
          rows={3}
        />
      </div>

      <button
        onClick={handleSchedule}
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-indigo-600/20 active:scale-95 disabled:opacity-50 text-lg flex items-center justify-center gap-3"
      >
        {loading ? (
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : 'Confirm Visit Schedule'}
      </button>
      
      <p className="text-center mt-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
        No commitment required. Cancel anytime.
      </p>
    </div>
  );
}