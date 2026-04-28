'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase/client';
import { ParentPortalLink } from '@/components/student/ParentPortalLink';
import { Phone, MessageCircle, Calendar, Star, Heart, Home, MapPin, ExternalLink, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

interface Unlock {
  id: string;
  listing_id: string;
  created_at: string;
  moved_in_at: string | null;
  listing: {
    id: string;
    title: string;
    locality: string;
    city: string;
    price: number;
    photos: string[];
    landlord_contact: {
      phone: string;
      whatsapp_link: string;
      name: string;
    } | null;
  };
}

export default function StudentUnlocks() {
  const { user } = useAuth();
  const [unlocks, setUnlocks] = useState<Unlock[]>([]);
  const [savedListings, setSavedListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'unlocks' | 'saved'>('unlocks');

  useEffect(() => {
    if (user) {
      fetchUnlocks();
      fetchSavedListings();
    }
  }, [user]);

  const fetchUnlocks = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('listing_unlocks')
        .select(`
          id,
          created_at,
          moved_in_at,
          listing_id,
          listings!inner(
            id,
            title,
            locality,
            city,
            price,
            photos,
            landlord_contacts(
              phone,
              whatsapp_link,
              name
            )
          )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Transform the data to match our interface
      const transformedData = (data || []).map((item: any) => ({
        id: item.id,
        listing_id: item.listing_id,
        created_at: item.created_at,
        moved_in_at: item.moved_in_at,
        listing: {
          id: item.listings.id,
          title: item.listings.title,
          locality: item.listings.locality,
          city: item.listings.city,
          price: item.listings.price,
          photos: item.listings.photos || [],
          landlord_contact: item.listings.landlord_contacts?.[0] || null
        }
      }));
      
      setUnlocks(transformedData);
    } catch (error) {
      console.error('Error fetching unlocks:', error);
      toast.error('Failed to load unlocks');
    } finally {
      setLoading(false);
    }
  };

  const fetchSavedListings = () => {
    const saved = localStorage.getItem('savedListings');
    if (saved) {
      setSavedListings(JSON.parse(saved));
    }
  };

  const handleMarkMovedIn = async (unlockId: string) => {
    try {
      const { error } = await supabase
        .from('listing_unlocks')
        .update({ moved_in_at: new Date().toISOString() })
        .eq('id', unlockId);

      if (error) throw error;

      toast.success('Marked as moved in! Safety link shared with parents.');
      fetchUnlocks();

      // TODO: Trigger ReviewReminder email in 30 days
    } catch (error) {
      console.error('Error marking moved in:', error);
      toast.error('Failed to update status');
    }
  };

  const handleRemoveSaved = (listingId: string) => {
    const updated = savedListings.filter(id => id !== listingId);
    setSavedListings(updated);
    localStorage.setItem('savedListings', JSON.stringify(updated));
    toast.success('Removed from saved listings');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">My Unlocks</h1>
            <Link 
              href="/student/profile"
              className="text-teal-600 hover:text-teal-700 font-medium"
            >
              ← Back to Profile
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('unlocks')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'unlocks'
                ? 'bg-teal-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Unlocked Properties ({unlocks.length})
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'saved'
                ? 'bg-teal-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Saved Properties ({savedListings.length})
          </button>
        </div>

        {activeTab === 'unlocks' ? (
          <div className="space-y-6">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 bg-gray-200 rounded-lg"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded"></div>
                        <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : unlocks.length === 0 ? (
              <div className="text-center py-12">
                <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No unlocked properties yet</h3>
                <p className="text-gray-600 mb-4">Start exploring and unlock properties to see contact details</p>
                <Link 
                  href="/listings"
                  className="inline-flex items-center px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-colors"
                >
                  Browse Properties
                </Link>
              </div>
            ) : (
              <>
                {unlocks.map((unlock) => (
                  <div key={unlock.id} className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex gap-6">
                      {/* Property Photo */}
                      <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                        {unlock.listing.photos && unlock.listing.photos.length > 0 ? (
                          <img 
                            src={unlock.listing.photos[0]} 
                            alt={unlock.listing.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                            <Home className="w-8 h-8 text-gray-400" />
                          </div>
                        )}
                      </div>

                      {/* Property Details */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {unlock.listing.title}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                              <MapPin className="w-4 h-4" />
                              <span>{unlock.listing.locality}, {unlock.listing.city}</span>
                            </div>
                            <div className="text-lg font-bold text-teal-600">
                              ₹{unlock.listing.price.toLocaleString()}/month
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-500">Unlocked on</div>
                            <div className="font-medium text-gray-900">
                              {formatDate(unlock.created_at)}
                            </div>
                          </div>
                        </div>

                        {/* Contact Actions */}
                        {unlock.listing.landlord_contact && (
                          <div className="flex gap-3 mb-4">
                            <a
                              href={`tel:${unlock.listing.landlord_contact.phone}`}
                              className="flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-colors"
                            >
                              <Phone className="w-4 h-4" />
                              Call
                            </a>
                            <a
                              href={unlock.listing.landlord_contact.whatsapp_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                            >
                              <MessageCircle className="w-4 h-4" />
                              WhatsApp
                            </a>
                            <Link
                              href={`/listings/${unlock.listing.id}`}
                              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" />
                              View Listing
                            </Link>
                          </div>
                        )}

                        {/* Status Actions */}
                        <div className="flex items-center justify-between pt-4 border-t">
                          <div className="flex items-center gap-2">
                            {unlock.moved_in_at ? (
                              <div className="flex items-center gap-2 text-green-600">
                                <Check className="w-4 h-4" />
                                <span className="text-sm font-medium">Moved in on {formatDate(unlock.moved_in_at)}</span>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleMarkMovedIn(unlock.id)}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                              >
                                <Calendar className="w-4 h-4" />
                                Mark Moved In
                              </button>
                            )}
                          </div>
                          
                          {unlock.moved_in_at && (
                            <Link
                              href={`/listings/${unlock.listing.id}/review`}
                              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium rounded-lg transition-colors"
                            >
                              <Star className="w-4 h-4" />
                              Leave Review
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Parent Portal Link - Show after moved in */}
                    {unlock.moved_in_at && (
                      <div className="mt-6 pt-6 border-t">
                        <ParentPortalLink />
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}
          </div>
        ) : (
          /* Saved Listings Tab */
          <div className="space-y-6">
            {savedListings.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No saved properties yet</h3>
                <p className="text-gray-600 mb-4">Save properties you're interested in to view them later</p>
                <Link 
                  href="/listings"
                  className="inline-flex items-center px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-colors"
                >
                  Browse Properties
                </Link>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">Saved listings feature coming soon!</p>
                <p className="text-sm text-gray-500 mt-2">You have {savedListings.length} saved properties.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}