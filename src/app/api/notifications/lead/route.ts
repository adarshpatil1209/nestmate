import { NextResponse } from 'next/server';
import { adminSupabase } from '@/lib/supabase/admin';
import { sendLandlordNewLead, sendStudentUnlockConfirm } from '@/lib/email';

export async function POST(req: Request) {
  try {
    // 1. Internal Auth
    const secret = req.headers.get('x-internal-secret');
    if (secret !== process.env.INTERNAL_API_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { listing_id, student_id, landlord_id } = await req.json();

    // 2. Fetch Data
    const [listingRes, studentRes, landlordRes] = await Promise.all([
      adminSupabase
        .from('listings')
        .select('title, address')
        .eq('id', listing_id)
        .single(),
      adminSupabase
        .from('users')
        .select('full_name, email, college, year')
        .eq('id', student_id)
        .single(),
      adminSupabase
        .from('users')
        .select('full_name, email, phone')
        .eq('id', landlord_id)
        .single()
    ]);

    if (!listingRes.data || !studentRes.data || !landlordRes.data) {
      return NextResponse.json({ error: 'Missing data' }, { status: 404 });
    }

    const listing = listingRes.data;
    const student = studentRes.data;
    const landlord = landlordRes.data;

    // 3. Send Emails
    await Promise.all([
      // To Landlord
      sendLandlordNewLead(
        landlord.email,
        landlord.full_name,
        student.college || 'N/A',
        student.year || 'N/A',
        listing.title
      ),
      // To Student
      sendStudentUnlockConfirm(
        student.email,
        student.full_name,
        listing.title,
        listing_id,
        landlord.full_name,
        landlord.phone || 'N/A',
        listing.address
      )
    ]);

    // 4. INSERT notification for landlord in DB
    await adminSupabase.from('notifications').insert({
      user_id: landlord_id,
      title: 'New Lead Unlocked',
      body: `A student from ${student.college} just unlocked your contact for "${listing.title}".`,
      type: 'lead',
      metadata: { listing_id, student_id }
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Lead notification error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}