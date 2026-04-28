export type UserRole = 'student' | 'landlord';
export type ListingStatus = 'draft' | 'pending' | 'live' | 'occupied' | 'flagged';
export type ListingType = 'shared_pg' | 'private_pg' | 'shared_flat' | 'private_flat' | 'hostel' | 'sublet';
export type GenderPref = 'male' | 'female' | 'any';
export type UnlockType = 'single' | 'duo' | 'bundle' | 'week';
export type VisitStatus = 'scheduled' | 'completed' | 'cancelled';

export interface User {
  id: string; email: string; phone: string; role: UserRole; full_name: string; avatar_url: string;
  college_id: string; college_name: string; verified_at: Date; aadhaar_verified: boolean; created_at: Date;
}

export interface College {
  id: string; name: string; city: string; latitude: number; longitude: number; student_count: number;
}

export interface Amenities {
  wifi: boolean; ac: boolean; geyser: boolean; laundry: boolean; parking: boolean; mess: boolean;
  tv: boolean; fridge: boolean; washing_machine: boolean; hot_water: boolean;
}

export interface ListingMedia {
  id: string; listing_id: string; media_type: 'photo'|'video'; url: string; is_primary: boolean;
}

export interface VisitSlot {
  id: string; listing_id: string; student_id: string; landlord_id: string;
  scheduled_date: Date; scheduled_time: string;
  status: VisitStatus; notes: string; created_at: Date;
}

export interface Listing {
  id: string; landlord_id: string; landlord_name: string; landlord_avatar: string;
  landlord_aadhaar_verified: boolean;
  type: ListingType; title: string; description: string; price: number; deposit: number;
  address: string; latitude: number; longitude: number; city: string; locality: string;
  gender_pref: GenderPref; diet_pref: string; occupants_max: number;
  available_from: Date; video_url: string; video_uid: string;
  video_verified: boolean; video_uploaded_at: Date;
  status: ListingStatus; featured: boolean; flag_count: number;
  distance_km: number; safety_score: number; female_safety_score: number;
  amenities: Amenities;
  media: ListingMedia[];
  review_count: number; avg_rating: number;
  visit_slots: VisitSlot[];
  reviews: Review[];
  created_at: Date;
}

export interface ListingFilters {
  college_id?: string; budget_min?: number; budget_max?: number;
  type?: ListingType; gender_pref?: GenderPref; amenities?: Partial<Amenities>;
  distance_km?: number; page?: number; sort?: string;
}

export interface ListingUnlock {
  id: string; student_id: string; listing_id: string; unlock_type: UnlockType;
  amount_paid: number; razorpay_payment_id: string; unlocked_at: Date;
}

export interface Review {
  id: string; listing_id: string; reviewer_id: string; reviewer_name: string;
  reviewer_avatar: string; rating: number; body: string;
  verified_stay: boolean; moved_in_at: Date; created_at: Date;
}

export interface Transaction {
  id: string; user_id: string; amount: number; type: string;
  razorpay_payment_id: string; razorpay_order_id: string;
  status: string; listing_id: string; created_at: Date;
}

export interface LandlordContact {
  name: string; phone: string; whatsapp_link: string; email: string;
}

export interface UnlockOption {
  type: UnlockType; label: string; price: number;
  paise: number; description: string; badge?: string;
}

export interface CommunityPost {
  id: string; college_id: string; author_id: string; author_name: string;
  author_avatar: string; category: string; title: string; body: string;
  upvotes: number; created_at: Date;
}

export interface SafetyScore {
  id: string; locality_name: string; college_id: string;
  overall_score: number; female_score: number;
  police_distance_km: number; hospital_distance_km: number;
  updated_at: Date;
}

export interface ParentPortalData {
  student_name: string; listing_title: string; address: string;
  landlord_verified: boolean; safety_score: number;
  move_in_date: Date; emergency_contact: string;
}