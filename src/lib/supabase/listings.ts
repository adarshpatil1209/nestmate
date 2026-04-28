import { supabase } from './client';
import { ListingFilters, Listing, LandlordContact } from '@/types';

/**
 * TASK 1: SUPABASE QUERY FUNCTIONS
 */

export async function getListings(filters: ListingFilters): Promise<Listing[]> {
  const queryParams: any = {
    p_college_id: filters.college_id || null,
    p_budget_min: filters.budget_min || 0,
    p_budget_max: filters.budget_max || 1000000,
    p_type: filters.type || null,
    p_gender_pref: filters.gender_pref || null,
    p_page: filters.page || 1,
    p_sort: filters.sort || 'default'
  };

  // Map amenities filter to RPC parameters
  if (filters.amenities) {
    if (filters.amenities.wifi) queryParams.p_wifi = true;
    if (filters.amenities.ac) queryParams.p_ac = true;
    if (filters.amenities.geyser) queryParams.p_geyser = true;
    if (filters.amenities.laundry) queryParams.p_laundry = true;
    if (filters.amenities.parking) queryParams.p_parking = true;
    if (filters.amenities.mess) queryParams.p_mess = true;
  }

  const { data, error } = await supabase.rpc('get_listings_v2', queryParams);

  if (error) {
    console.error('Error fetching listings via RPC:', error);
    return [];
  }

  // Map RPC output to Listing type
  return (data || []).map((l: any) => ({
    ...l,
    amenities: l.amenities_obj,
    media: l.media_arr
  })) as Listing[];
}

export async function getListingById(id: string): Promise<Listing | null> {
  const { data, error } = await supabase
    .from('listings')
    .select(`
      *,
      listing_media(*),
      amenities(*),
      reviews(*),
      users!listings_landlord_id_fkey(full_name, avatar_url, aadhaar_verified)
    `)
    .eq('id', id)
    .single();

  if (error || !data) {
    console.error('Error fetching listing by ID:', error);
    return null;
  }

  // Fetch safety scores by locality
  if (data.locality) {
    const { data: safetyData } = await supabase
      .from('safety_scores')
      .select('*')
      .eq('locality_name', data.locality)
      .single();
    
    if (safetyData) {
      data.safety_score = safetyData.overall_score;
      data.female_safety_score = safetyData.female_score;
    }
  }

  // Map fields and limit reviews
  const listing: Listing = {
    ...data,
    landlord_name: data.users?.full_name,
    landlord_avatar: data.users?.avatar_url,
    landlord_aadhaar_verified: data.users?.aadhaar_verified,
    media: data.listing_media,
    reviews: (data.reviews || []).slice(0, 10)
  };

  return listing;
}

export async function hasUserUnlocked(userId: string, listingId: string): Promise<boolean> {
  const { count, error } = await supabase
    .from('listing_unlocks')
    .select('*', { count: 'exact', head: true })
    .eq('student_id', userId)
    .eq('listing_id', listingId);
    
  if (error) return false;
  return (count || 0) > 0;
}

export async function getLandlordContact(listingId: string, userId: string): Promise<LandlordContact> {
  const isUnlocked = await hasUserUnlocked(userId, listingId);
  if (!isUnlocked) {
    throw new Error('Contact details not unlocked');
  }

  // SELECT phone, full_name, email FROM users WHERE id = (SELECT landlord_id FROM listings WHERE id = listingId)
  const { data: listingData } = await supabase
    .from('listings')
    .select('landlord_id')
    .eq('id', listingId)
    .single();

  if (!listingData) throw new Error('Listing not found');

  const { data: landlord, error } = await supabase
    .from('users')
    .select('phone, full_name, email')
    .eq('id', listingData.landlord_id)
    .single();

  if (error || !landlord) {
    throw new Error('Landlord contact details not found');
  }

  return {
    name: landlord.full_name,
    phone: landlord.phone,
    email: landlord.email,
    whatsapp_link: `https://wa.me/91${landlord.phone.replace(/[^0-9]/g, '')}`,
  };
}

export async function createListing(data: any, landlordId: string) {
  const { amenities, ...listingData } = data;
  
  const { data: insertedListing, error: listingError } = await supabase
    .from('listings')
    .insert({ ...listingData, landlord_id: landlordId })
    .select()
    .single();

  if (listingError) throw listingError;

  if (amenities) {
    const { error: amenitiesError } = await supabase
      .from('amenities')
      .insert({ ...amenities, listing_id: insertedListing.id });
      
    if (amenitiesError) console.error('Error adding amenities:', amenitiesError);
  }

  return { id: insertedListing.id };
}

export async function getLandlordListings(landlordId: string) {
  const { data, error } = await supabase
    .from('listings')
    .select(`
      *,
      leads:listing_unlocks(count)
    `)
    .eq('landlord_id', landlordId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching landlord listings:', error);
    return [];
  }
  
  return data.map(l => ({
    ...l,
    lead_count: l.leads?.[0]?.count || 0
  }));
}

export async function updateListingVideoStatus(videoUid: string, videoUrl: string) {
  const { error } = await supabase
    .from('listings')
    .update({
      video_url: videoUrl,
      video_uid: videoUid,
      video_verified: true,
      video_uploaded_at: new Date().toISOString(),
      status: 'pending'
    })
    .eq('video_uid', videoUid);

  if (error) throw error;
  return true;
}

export async function flagListing(listingId: string, userId: string, reason: string) {
  // 1. Insert incident report
  const { error: incidentError } = await supabase
    .from('incident_reports')
    .insert({
      listing_id: listingId,
      reporter_id: userId,
      description: reason,
      category: 'flagged'
    });

  if (incidentError) throw incidentError;

  // 2. Increment flag count
  const { data: listing } = await supabase
    .from('listings')
    .select('flag_count')
    .eq('id', listingId)
    .single();

  const newCount = (listing?.flag_count || 0) + 1;
  const updates: any = { flag_count: newCount };

  // 3. Auto-hide if threshold reached
  if (newCount >= 3) {
    updates.status = 'flagged';
  }

  await supabase
    .from('listings')
    .update(updates)
    .eq('id', listingId);

  return true;
}