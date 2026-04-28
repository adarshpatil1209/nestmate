import { MetadataRoute } from 'next'
import { adminSupabase } from '@/lib/supabase/admin'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://nestmate.vercel.app'

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/listings`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/community`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
  ]

  try {
    // Fetch live listings
    const { data: listings } = await adminSupabase
      .from('listings')
      .select('id, updated_at')
      .eq('status', 'live')
      .order('updated_at', { ascending: false })

    const listingPages = listings?.map((listing) => ({
      url: `${baseUrl}/listings/${listing.id}`,
      lastModified: new Date(listing.updated_at),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })) || []

    // Fetch community posts
    const { data: posts } = await adminSupabase
      .from('community_posts')
      .select('id, updated_at')
      .eq('status', 'published')
      .order('updated_at', { ascending: false })

    const communityPages = posts?.map((post) => ({
      url: `${baseUrl}/community/${post.id}`,
      lastModified: new Date(post.updated_at),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })) || []

    return [...staticPages, ...listingPages, ...communityPages]
  } catch (error) {
    console.error('Error generating sitemap:', error)
    // Return static pages only if there's an error
    return staticPages
  }
}
