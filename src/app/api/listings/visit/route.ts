import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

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

    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Parse request body
    const body = await req.json();
    const { listing_id, scheduled_date, time_slot, notes } = body;

    if (!listing_id || !scheduled_date || !time_slot) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // 3. Get listing details for email
    const { data: listing } = await supabase
      .from('listings')
      .select('title, locality, city, landlord_id')
      .eq('id', listing_id)
      .single();

    if (!listing) {
      return NextResponse.json({ error: 'Listing not found' }, { status: 404 });
    }

    // 4. Create visit request
    const { data: visit, error: visitError } = await supabase
      .from('visit_requests')
      .insert({
        listing_id,
        user_id: user.id,
        scheduled_date,
        time_slot,
        notes: notes || '',
        status: 'pending'
      })
      .select()
      .single();

    if (visitError) {
      return NextResponse.json({ error: 'Failed to create visit request' }, { status: 500 });
    }

    // 5. Send email notifications (TODO: Implement email sending)
    try {
      // TODO: Implement email functions in email.ts
      // Send to student with visit confirmation
      // Send to landlord with new visit notification
      console.log('Visit scheduled - emails to be implemented');
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the request if email fails
    }

    return NextResponse.json({ success: true, visit });

  } catch (error) {
    console.error('Visit request error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}