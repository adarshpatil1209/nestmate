'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createListing } from '@/lib/supabase/listings';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';
import { 
  Home, Bed, Building2, MapPin, Users, Heart, Wifi, Zap, Video, 
  CheckCircle2, ChevronRight, ChevronLeft, Upload, X, Plus, Minus
} from 'lucide-react';
import { VideoUploader } from './VideoUploader';
import { ListingCard } from '@/components/listings/ListingCard';

interface ListingFormProps {
  onStepChange: (step: number) => void;
}

export function ListingForm({ onStepChange }: ListingFormProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isDraftLoaded, setIsDraftLoaded] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    type: 'shared_pg',
    price: '',
    deposit: '',
    address: '',
    locality: '',
    city: 'Pune',
    gender_pref: 'any',
    diet_pref: 'any',
    occupants_max: 1,
    available_from: new Date().toISOString().split('T')[0],
    description: '',
    house_rules: '',
  });

  const [amenities, setAmenities] = useState({
    wifi: false, ac: false, geyser: false, laundry: false, parking: false, mess: false,
    tv: false, fridge: false, washing_machine: false, hot_water: false
  });

  const [photos, setPhotos] = useState<string[]>([]);
  const [videoVerified, setVideoVerified] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [videoUid, setVideoUid] = useState('');

  // Auto-save to localStorage
  useEffect(() => {
    if (isDraftLoaded) {
      localStorage.setItem('nestmate_listing_draft', JSON.stringify({ formData, amenities, photos, step }));
    }
  }, [formData, amenities, photos, step, isDraftLoaded]);

  // Restore from localStorage
  useEffect(() => {
    const draft = localStorage.getItem('nestmate_listing_draft');
    if (draft) {
      try {
        const parsed = JSON.parse(draft);
        setFormData(parsed.formData);
        setAmenities(parsed.amenities);
        setPhotos(parsed.photos || []);
        setStep(parsed.step || 1);
        onStepChange(parsed.step || 1);
      } catch (e) {
        console.error('Error parsing draft', e);
      }
    }
    setIsDraftLoaded(true);
  }, []);

  const handleNext = () => {
    if (validateStep()) {
      const nextStep = step + 1;
      setStep(nextStep);
      onStepChange(nextStep);
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    const prevStep = step - 1;
    setStep(prevStep);
    onStepChange(prevStep);
    window.scrollTo(0, 0);
  };

  const validateStep = () => {
    if (step === 1) {
      if (!formData.title || !formData.price || !formData.deposit) {
        toast.error('Please fill all required fields');
        return false;
      }
    }
    if (step === 2) {
      if (!formData.address || !formData.locality) {
        toast.error('Location details are required');
        return false;
      }
    }
    if (step === 4) {
      if (photos.length === 0) {
        toast.error('At least 1 photo is required');
        return false;
      }
    }
    return true;
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // Mock photo upload - in real app we'd upload to Supabase Storage
      const newPhoto = URL.createObjectURL(e.target.files[0]);
      setPhotos(prev => [...prev, newPhoto].slice(0, 10));
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!user) return toast.error('You must be logged in');
    if (!videoVerified) return toast.error('Video walkthrough is required');

    try {
      setLoading(true);
      const dataToSave = {
        ...formData,
        price: parseInt(formData.price) || 0,
        deposit: parseInt(formData.deposit) || 0,
        status: 'pending',
        video_verified: true,
        video_url: videoUrl,
        video_uid: videoUid,
        amenities: { ...amenities },
        // Photos would be real URLs in production
        media: photos.map((url, i) => ({ url, type: 'image', is_primary: i === 0 }))
      };

      await createListing(dataToSave, user.id);
      localStorage.removeItem('nestmate_listing_draft');
      toast.success('Listing submitted for review!');
      router.push('/landlord/dashboard');
    } catch (error: any) {
      toast.error('Failed to submit: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Render Helpers
  const PropertyTypeCard = ({ type, label, icon: Icon }: any) => (
    <button
      onClick={() => setFormData(p => ({ ...p, type }))}
      className={`flex flex-col items-center justify-center p-6 rounded-3xl border-2 transition-all ${
        formData.type === type 
          ? 'border-teal-500 bg-teal-50 text-teal-700 shadow-lg shadow-teal-600/5 ring-4 ring-teal-500/5' 
          : 'border-slate-100 hover:border-slate-200 text-slate-400'
      }`}
    >
      <Icon className={`w-10 h-10 mb-3 ${formData.type === type ? 'text-teal-600' : 'text-slate-300'}`} />
      <span className="text-sm font-black uppercase tracking-widest">{label}</span>
    </button>
  );

  return (
    <div className="bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12">
      
      {/* STEP 1: Basic Details */}
      {step === 1 && (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div>
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Property Type</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <PropertyTypeCard type="shared_pg" label="Shared PG" icon={Users} />
              <PropertyTypeCard type="private_pg" label="Private PG" icon={Bed} />
              <PropertyTypeCard type="shared_flat" label="Shared Flat" icon={Building2} />
              <PropertyTypeCard type="private_flat" label="Private Flat" icon={Home} />
              <PropertyTypeCard type="hostel" label="Hostel" icon={Bed} />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-3">Listing Title</label>
              <div className="relative">
                <input 
                  maxLength={100}
                  value={formData.title}
                  onChange={e => setFormData(p => ({ ...p, title: e.target.value }))}
                  placeholder="e.g. Modern Private Room near MIT College"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:border-teal-500 font-bold text-slate-700 transition-all"
                />
                <span className="absolute right-4 bottom-[-24px] text-[10px] font-black text-slate-300 uppercase">{formData.title.length}/100</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-3">Monthly Rent</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-slate-400">Rs</span>
                  <input 
                    type="number"
                    value={formData.price}
                    onChange={e => setFormData(p => ({ ...p, price: e.target.value }))}
                    placeholder="8,000"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl pl-14 pr-6 py-4 outline-none focus:bg-white focus:border-teal-500 font-black text-slate-700 transition-all text-xl"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-3">Security Deposit</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-slate-400">Rs</span>
                  <input 
                    type="number"
                    value={formData.deposit}
                    onChange={e => setFormData(p => ({ ...p, deposit: e.target.value }))}
                    placeholder="15,000"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl pl-14 pr-6 py-4 outline-none focus:bg-white focus:border-teal-500 font-black text-slate-700 transition-all text-xl"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-3">Description</label>
              <textarea 
                rows={4}
                maxLength={1000}
                value={formData.description}
                onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
                placeholder="Tell students about the property, nearby landmarks, and vibe..."
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:border-teal-500 font-medium text-slate-700 transition-all resize-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Location */}
      {step === 2 && (
        <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-3">City</label>
              <select 
                value={formData.city}
                onChange={e => setFormData(p => ({ ...p, city: e.target.value }))}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:border-teal-500 font-bold text-slate-700 transition-all appearance-none"
              >
                {['Pune', 'Mumbai', 'Bangalore', 'Delhi', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Indore', 'Bhopal', 'Chandigarh', 'Nagpur', 'Visakhapatnam', 'Coimbatore', 'Kochi', 'Patna', 'Mysore', 'Guwahati'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-3">Locality / Area</label>
              <input 
                value={formData.locality}
                onChange={e => setFormData(p => ({ ...p, locality: e.target.value }))}
                placeholder="e.g. Viman Nagar"
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:border-teal-500 font-bold text-slate-700 transition-all"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-3">Full Address</label>
            <textarea 
              rows={2}
              value={formData.address}
              onChange={e => setFormData(p => ({ ...p, address: e.target.value }))}
              placeholder="Building name, Floor, Flat number, Street address..."
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:border-teal-500 font-medium text-slate-700 transition-all resize-none"
            />
          </div>
          <div className="bg-slate-50 rounded-[2rem] h-64 flex flex-col items-center justify-center border-2 border-dashed border-slate-200">
            <MapPin className="w-12 h-12 text-slate-200 mb-4" />
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Map preview will show here after address entry</p>
          </div>
        </div>
      )}

      {/* STEP 3: Preferences */}
      {step === 3 && (
        <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Gender Preference</label>
              <div className="flex gap-4">
                {[
                  { id: 'male', label: 'Male Only', icon: Users },
                  { id: 'female', label: 'Female Only', icon: Users },
                  { id: 'any', label: 'Any', icon: CheckCircle2 }
                ].map(g => (
                  <button
                    key={g.id}
                    onClick={() => setFormData(p => ({ ...p, gender_pref: g.id }))}
                    className={`flex-1 p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                      formData.gender_pref === g.id ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-100 text-slate-400'
                    }`}
                  >
                    <g.icon className="w-6 h-6" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{g.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Max Occupants</label>
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => setFormData(p => ({ ...p, occupants_max: Math.max(1, p.occupants_max - 1) }))}
                  className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center hover:bg-slate-100 transition-colors"
                >
                  <Minus className="w-6 h-6 text-slate-400" />
                </button>
                <span className="text-4xl font-black text-slate-900 w-12 text-center">{formData.occupants_max}</span>
                <button 
                  onClick={() => setFormData(p => ({ ...p, occupants_max: Math.min(10, p.occupants_max + 1) }))}
                  className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center hover:bg-slate-100 transition-colors"
                >
                  <Plus className="w-6 h-6 text-slate-400" />
                </button>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-3">House Rules (Optional)</label>
            <textarea 
              rows={3}
              value={formData.house_rules}
              onChange={e => setFormData(p => ({ ...p, house_rules: e.target.value }))}
              placeholder="e.g. No smoking, visitors allowed till 10 PM..."
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:border-teal-500 font-medium text-slate-700 transition-all resize-none"
            />
          </div>
        </div>
      )}

      {/* STEP 4: Amenities + Media */}
      {step === 4 && (
        <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
          <div>
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {Object.keys(amenities).map((key) => (
                <button
                  key={key}
                  onClick={() => setAmenities(prev => ({ ...prev, [key]: !prev[key as keyof typeof amenities] }))}
                  className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                    amenities[key as keyof typeof amenities] ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-100 text-slate-400'
                  }`}
                >
                  {/* Map icons here in a real app */}
                  <div className="w-6 h-6 flex items-center justify-center"><CheckCircle2 className="w-5 h-5" /></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-center">{key.replace('_', ' ')}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Photos (Min 1, Max 10)</label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {photos.map((photo, i) => (
                <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group border border-slate-100">
                  <img src={photo} alt="" className="w-full h-full object-cover" />
                  <button 
                    onClick={() => removePhoto(i)}
                    className="absolute top-2 right-2 p-1.5 bg-white/90 text-rose-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {i === 0 && <span className="absolute bottom-2 left-2 px-2 py-1 bg-teal-500 text-white text-[8px] font-black uppercase rounded-md shadow-lg">Primary</span>}
                </div>
              ))}
              {photos.length < 10 && (
                <label className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors">
                  <Upload className="w-8 h-8 text-slate-300 mb-2" />
                  <span className="text-[10px] font-black text-slate-400 uppercase">Upload Photo</span>
                  <input type="file" className="hidden" onChange={handlePhotoUpload} accept="image/*" />
                </label>
              )}
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100">
            <VideoUploader 
              listingId="new" 
              onSuccess={(uid, url) => {
                setVideoVerified(true);
                setVideoUid(uid);
                setVideoUrl(url);
              }} 
            />
          </div>
        </div>
      )}

      {/* STEP 5: Review + Submit */}
      {step === 5 && (
        <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Checklist</h3>
              <div className="space-y-4">
                <CheckItem label="Title and Description" checked={formData.title.length > 0} />
                <CheckItem label="Price and Deposit" checked={parseInt(formData.price) > 0} />
                <CheckItem label="Full Address provided" checked={formData.address.length > 0} />
                <CheckItem label="At least 1 photo uploaded" checked={photos.length > 0} />
                <CheckItem label="Video walkthrough verified" checked={videoVerified} critical />
              </div>
            </div>
            <div className="opacity-70 scale-90 origin-top pointer-events-none">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 text-center">Preview</h3>
              <ListingCard listing={{
                ...formData,
                price: parseInt(formData.price) || 0,
                media: photos.map(url => ({ url, type: 'image' }))
              } as any} />
            </div>
          </div>
        </div>
      )}

      {/* Footer Navigation */}
      <div className="mt-16 flex items-center justify-between pt-8 border-t border-slate-100">
        {step > 1 ? (
          <button
            onClick={handleBack}
            className="flex items-center gap-3 px-8 py-5 rounded-2xl font-black text-slate-400 hover:text-slate-600 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" /> Back
          </button>
        ) : <div />}

        {step < 5 ? (
          <button
            onClick={handleNext}
            className="flex items-center gap-3 bg-slate-900 hover:bg-black text-white font-black px-12 py-5 rounded-2xl transition-all shadow-xl shadow-slate-900/10 active:scale-95"
          >
            Next Step <ChevronRight className="w-6 h-6" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={loading || !videoVerified}
            className="flex items-center gap-3 bg-[#0D9488] hover:bg-teal-700 text-white font-black px-12 py-5 rounded-2xl transition-all shadow-xl shadow-teal-600/30 active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit Listing'} <CheckCircle2 className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
}

function CheckItem({ label, checked, critical }: { label: string; checked: boolean; critical?: boolean }) {
  return (
    <div className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all ${checked ? 'bg-emerald-50 border-emerald-500/20' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
      <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${checked ? 'bg-emerald-500' : critical ? 'bg-rose-500' : 'bg-slate-200'}`}>
        {checked && <CheckCircle2 className="w-4 h-4 text-white" />}
      </div>
      <span className={`text-sm font-black ${checked ? 'text-emerald-900' : critical ? 'text-rose-900' : 'text-slate-400'}`}>{label}</span>
    </div>
  );
}