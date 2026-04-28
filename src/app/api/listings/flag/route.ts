import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { flagListing } from '@/lib/supabase/listings';
import { limiters } from '@/lib/ratelimit';

export async function POST(req: Request) {
  try {
    // 1. Authenticate user via Supabase session cookie
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value;
          },
        },
      }
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Rate-limit: max 3 flag submissions per hour per user
    const limit = limiters.flag(user.id);
    if (!limit.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please slow down.' },
        {
          status: 429,
          headers: { 'X-RateLimit-Reset': limit.resetAt.toISOString() },
        }
      );
    }

    // 3. Parse request body
    const { listing_id, reason } = await req.json();

    if (!listing_id || typeof listing_id !== 'string') {
      return NextResponse.json({ error: 'listing_id is required' }, { status: 400 });
    }
    if (!reason || typeof reason !== 'string' || reason.trim().length < 10) {
      return NextResponse.json(
        { error: 'Please provide a reason (at least 10 characters).' },
        { status: 400 }
      );
    }

    // 4. Prevent landlords from flagging their own listing
    const { data: listing } = await supabase
      .from('listings')
      .select('landlord_id')
      .eq('id', listing_id)
      .single();

    if (listing?.landlord_id === user.id) {
      return NextResponse.json(
        { error: 'You cannot flag your own listing.' },
        { status: 403 }
      );
    }

    // 5. Prevent duplicate flags from the same user
    const { data: existingFlag } = await supabase
      .from('incident_reports')
      .select('id')
      .eq('listing_id', listing_id)
      .eq('reported_by', user.id)
      .maybeSingle();

    if (existingFlag) {
      return NextResponse.json(
        { error: 'You have already flagged this listing.' },
        { status: 409 }
      );
    }

    // 6. Record the flag and auto-hide if threshold (≥3) is reached
    await flagListing(listing_id, user.id, reason.trim());

    // 7. Check new flag count to inform the client
    const { data: updated } = await supabase
      .from('listings')
      .select('flag_count, status')
      .eq('id', listing_id)
      .single();

    return NextResponse.json({
      success: true,
      auto_hidden: updated?.status === 'flagged',
      remaining_limit: limit.remaining,
    });
  } catch (error) {
    console.error('Flag listing error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}