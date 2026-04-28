'use client';

import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Filter, X, ChevronRight, Home as HomeIcon } from 'lucide-react';
import { getListings } from '@/lib/supabase/listings';
import { Listing } from '@/types';
import { ListingCard } from '@/components/listings/ListingCard';
import { ListingSkeleton } from '@/components/listings/ListingSkeleton';
import { SearchFilters } from '@/components/listings/SearchFilters';
import { supabase } from '@/lib/supabase/client';

/**
 * TASK 3: LISTINGS PAGE
 */

export default function ListingsPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [collegeName, setCollegeName] = useState('colleges');
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);

  const collegeId = searchParams.get('college');

  useEffect(() => {
    if (collegeId) {
      supabase.from('colleges').select('name').eq('id', collegeId).single()
        .then(({ data }) => {
          if (data) setCollegeName(data.name);
        });
    } else {
      setCollegeName('popular colleges');
    }
  }, [collegeId]);

  useEffect(() => {
    const fetchInitialListings = async () => {
      setLoading(true);
      setPage(1);
      const filters = {
        college_id: collegeId || undefined,
        budget_max: searchParams.get('budget') ? parseInt(searchParams.get('budget')!) : undefined,
        type: searchParams.get('type') as any || undefined,
        gender_pref: searchParams.get('gender') as any || undefined,
        sort: sort
      };
      
      const result = await getListings(filters, 1);
      setListings(result.listings);
      setHasMore(result.hasMore);
      setLoading(false);
    };

    fetchInitialListings();
  }, [collegeId, searchParams, sort]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMore();
        }
      },
      { threshold: 1.0 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, loading, page]);

  const loadMore = async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    const filters = {
      college_id: collegeId || undefined,
      budget_max: searchParams.get('budget') ? parseInt(searchParams.get('budget')!) : undefined,
      type: searchParams.get('type') as any || undefined,
      gender_pref: searchParams.get('gender') as any || undefined,
      sort: sort
    };
    
    const result = await getListings(filters, page + 1);
    setListings(prev => [...prev, ...result.listings]);
    setHasMore(result.hasMore);
    setPage(prev => prev + 1);
    setLoading(false);
  };

  const updateFilters = (newFilters: any) => {
    const params = new URLSearchParams(searchParams.toString());
    
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value.toString());
      } else {
        params.delete(key);
      }
    });
    
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                PGs & Flats near {collegeName}
              </h1>
              <p className="text-gray-600 mt-2">
                Video-verified properties • Zero broker fees • Verified landlords
              </p>
            </div>
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`${showMobileFilters ? 'block' : 'hidden'} lg:block w-80 flex-shrink-0`}>
            <SearchFilters
              onFiltersChange={updateFilters}
              initialFilters={{
                college: collegeId || '',
                budget: searchParams.get('budget') || '',
                type: searchParams.get('type') || '',
                gender: searchParams.get('gender') || ''
              }}
            />
          </div>

          {/* Listings Grid */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="bg-white rounded-lg border p-4 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  {!loading && `${listings.length} properties found`}
                </span>
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="default">Recommended</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>

            {/* Listings */}
            {loading && listings.length === 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <ListingSkeleton key={i} />
                ))}
              </div>
            ) : listings.length === 0 ? (
              <div className="text-center py-12">
                <HomeIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No properties found</h3>
                <p className="text-gray-600">Try adjusting your filters or search criteria</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {listings.map((listing) => (
                    <ListingCard key={listing.id} listing={listing} />
                  ))}
                </div>
                
                {/* Load More */}
                {hasMore && (
                  <div ref={loaderRef} className="text-center py-8">
                    {loading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-6 h-6 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-gray-600">Loading more...</span>
                      </div>
                    ) : (
                      <button
                        onClick={loadMore}
                        className="text-teal-600 hover:text-teal-700 font-medium"
                      >
                        Load more properties
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Button */}
      <button
        onClick={() => setShowMobileFilters(true)}
        className="md:hidden fixed bottom-6 right-6 bg-teal-600 text-white p-4 rounded-full shadow-lg z-40 flex items-center gap-2"
      >
        <Filter className="w-5 h-5" />
        <span className="font-medium">Filters</span>
      </button>

      {/* Mobile Filters Bottom Sheet */}
      {showMobileFilters && (
        <div className="md:hidden fixed inset-0 z-50">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowMobileFilters(false)}
          />
          
          {/* Sheet */}
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Filters</h2>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filters Content */}
            <SearchFilters onCloseMobile={() => setShowMobileFilters(false)} />

            {/* Apply Button */}
            <button
              onClick={() => setShowMobileFilters(false)}
              className="w-full bg-teal-600 text-white font-semibold py-4 rounded-xl mt-6"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
