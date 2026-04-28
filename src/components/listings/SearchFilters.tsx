'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { Wifi, Wind, Flame, Droplets, Car, Coffee, Tv, Monitor, ShieldCheck, MapPin, Search } from 'lucide-react';

/**
 * Task 3: SearchFilters component
 */

export function SearchFilters({ onCloseMobile }: { onCloseMobile?: () => void }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [colleges, setColleges] = useState<{ id: string; name: string }[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  
  const [filters, setFilters] = useState({
    college: searchParams.get('college') || '',
    budgetMin: 2000,
    budgetMax: searchParams.get('budget') ? parseInt(searchParams.get('budget')!) : 25000,
    type: searchParams.get('type') ? searchParams.get('type')!.split(',') : [] as string[],
    gender: searchParams.get('gender') || 'any',
    distance: searchParams.get('distance') || 'any',
    amenities: searchParams.get('amenities') ? searchParams.get('amenities')!.split(',') : [] as string[]
  });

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

  const handleApply = () => {
    const params = new URLSearchParams();
    if (filters.college) params.set('college', filters.college);
    if (filters.budgetMax < 25000) params.set('budget', filters.budgetMax.toString());
    if (filters.type.length > 0) params.set('type', filters.type.join(','));
    if (filters.gender !== 'any') params.set('gender', filters.gender);
    if (filters.distance !== 'any') params.set('distance', filters.distance);
    if (filters.amenities.length > 0) params.set('amenities', filters.amenities.join(','));
    
    router.push(`/listings?${params.toString()}`);
    if (onCloseMobile) onCloseMobile();
  };

  const handleClear = () => {
    setFilters({
      college: '',
      budgetMin: 2000,
      budgetMax: 25000,
      type: [],
      gender: 'any',
      distance: 'any',
      amenities: []
    });
    router.push('/listings');
    if (onCloseMobile) onCloseMobile();
  };

  const types = [
    { id: 'shared_pg', label: 'Shared PG' },
    { id: 'private_pg', label: 'Private PG' },
    { id: 'shared_flat', label: 'Shared Flat' },
    { id: 'private_flat', label: 'Private Flat' },
    { id: 'hostel', label: 'Hostel' },
    { id: 'sublet', label: 'Sublet' }
  ];

  const amenityOptions = [
    { id: 'wifi', label: 'WiFi', icon: <Wifi className="w-4 h-4" /> },
    { id: 'ac', label: 'AC', icon: <Wind className="w-4 h-4" /> },
    { id: 'geyser', label: 'Geyser', icon: <Flame className="w-4 h-4" /> },
    { id: 'laundry', label: 'Laundry', icon: <Droplets className="w-4 h-4" /> },
    { id: 'parking', label: 'Parking', icon: <Car className="w-4 h-4" /> },
    { id: 'mess', label: 'Mess', icon: <Coffee className="w-4 h-4" /> }
  ];

  return (
    <div className="flex flex-col h-full bg-white md:bg-transparent">
      <div className="flex-1 overflow-y-auto p-4 md:p-0 space-y-10 scrollbar-hide">
        
        {/* College Selector Autocomplete */}
        <div>
          <label className="block font-bold text-slate-900 mb-4">College</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search college..."
              value={searchQuery || colleges.find(c => c.id === filters.college)?.name || ''}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAutocomplete(true);
              }}
              onFocus={() => setShowAutocomplete(true)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 text-sm"
            />
            {showAutocomplete && filteredColleges.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white shadow-xl rounded-xl mt-2 border border-slate-100 overflow-hidden z-40">
                {filteredColleges.map(c => (
                  <button 
                    key={c.id}
                    onClick={() => {
                      setFilters({ ...filters, college: c.id });
                      setSearchQuery(c.name);
                      setShowAutocomplete(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 border-b border-slate-50 last:border-0 flex items-center gap-2 text-sm"
                  >
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Price Range Dual Slider (Simulated) */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <label className="block font-bold text-slate-900">Price Range</label>
            <span className="text-teal-600 font-bold text-sm">Rs {filters.budgetMin.toLocaleString()} — {filters.budgetMax.toLocaleString()}</span>
          </div>
          <div className="space-y-4">
            <input 
              type="range" 
              min="2000" 
              max="25000" 
              step="500"
              value={filters.budgetMax}
              onChange={(e) => setFilters({ ...filters, budgetMax: parseInt(e.target.value) })}
              className="w-full accent-teal-600"
            />
            <div className="flex justify-between text-xs text-slate-400 font-medium">
              <span>Rs 2,000</span>
              <span>Rs 25,000</span>
            </div>
          </div>
        </div>

        {/* Room Type */}
        <div>
          <label className="block font-bold text-slate-900 mb-4">Room Type</label>
          <div className="grid grid-cols-1 gap-3">
            {types.map(t => (
              <label key={t.id} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    checked={filters.type.includes(t.id)}
                    onChange={(e) => {
                      if (e.target.checked) setFilters({ ...filters, type: [...filters.type, t.id] });
                      else setFilters({ ...filters, type: filters.type.filter(x => x !== t.id) });
                    }}
                    className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-md checked:bg-teal-600 checked:border-teal-600 transition-all"
                  />
                  <ShieldCheck className="absolute w-5 h-5 text-white scale-0 peer-checked:scale-75 transition-transform left-0" />
                </div>
                <span className="text-slate-600 group-hover:text-slate-900 font-medium transition-colors">{t.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Gender Preference */}
        <div>
          <label className="block font-bold text-slate-900 mb-4">Gender Preference</label>
          <div className="flex flex-col gap-3">
            {['any', 'male', 'female'].map(g => (
              <label key={g} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="gender" 
                  checked={filters.gender === g}
                  onChange={() => setFilters({ ...filters, gender: g })}
                  className="w-5 h-5 text-teal-600 border-slate-200 focus:ring-teal-600"
                />
                <span className="capitalize text-slate-600 group-hover:text-slate-900 font-medium">{g}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div>
          <label className="block font-bold text-slate-900 mb-4">Amenities</label>
          <div className="grid grid-cols-1 gap-3">
            {amenityOptions.map(a => (
              <label key={a.id} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={filters.amenities.includes(a.id)}
                  onChange={(e) => {
                    if (e.target.checked) setFilters({ ...filters, amenities: [...filters.amenities, a.id] });
                    else setFilters({ ...filters, amenities: filters.amenities.filter(x => x !== a.id) });
                  }}
                  className="w-5 h-5 text-teal-600 rounded border-slate-200 focus:ring-teal-600"
                />
                <div className="flex items-center gap-2 text-slate-600 group-hover:text-slate-900 transition-colors">
                  {a.icon}
                  <span className="font-medium">{a.label}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Distance */}
        <div>
          <label className="block font-bold text-slate-900 mb-4">Distance from college</label>
          <div className="space-y-3">
            {['0.5km', '1km', '2km', '5km', 'any'].map(d => (
              <label key={d} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="distance" 
                  checked={filters.distance === d}
                  onChange={() => setFilters({ ...filters, distance: d })}
                  className="w-5 h-5 text-teal-600 border-slate-200 focus:ring-teal-600"
                />
                <span className="text-slate-600 group-hover:text-slate-900 font-medium">
                  {d === 'any' ? 'Any distance' : `< ${d}`}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4 md:p-0 md:pt-8 border-t border-slate-100 mt-8 bg-white md:bg-transparent sticky bottom-0">
        <button 
          onClick={handleApply}
          className="w-full bg-[#0D9488] text-white font-bold py-4 rounded-xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20 active:scale-[0.98] mb-4"
        >
          Apply Filters
        </button>
        <button 
          onClick={handleClear}
          className="w-full text-slate-400 font-bold py-2 rounded-xl hover:text-slate-900 transition-colors text-sm"
        >
          Clear all filters
        </button>
      </div>
    </div>
  );
}