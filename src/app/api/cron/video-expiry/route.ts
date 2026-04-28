import { NextResponse } from 'next/server';
import { adminSupabase } from '@/lib/supabase/admin';
import { sendVideoExpiringSoon } from '@/lib/email';

export async function GET(req: Request) {
  try {
    // 1. Cron Auth
    const authHeader = req.headers.get('Authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Query listings with videos uploaded > 25 days ago and still live
    // (Requirement says 25 days, usually videos expire after 30 days)
    const { data: listings, error } = await adminSupabase
      .from('listings')
      .select('id, title, video_uploaded_at, landlord_id, users!landlord_id(full_name, email)')
      .eq('status', 'live')
      .lt('video_uploaded_at', new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString());

    if (error) throw error;
    if (!listings || listings.length === 0) {
      return NextResponse.json({ message: 'No expiring videos found' });
    }

    // 3. Process each expiring video
    let count = 0;
    for (const listing of listings) {
      const landlord = (listing as any).users;
      if (landlord?.email) {
        await sendVideoExpiringSoon(
          landlord.email,
          landlord.full_name,
          listing.title,
          listing.id
        );

        // Update listing status
        await adminSupabase
          .from('listings')
          .update({ status: 'expiring_soon' })
          .eq('id', listing.id);
        
        count++;
      }
    }

    console.log(`[CRON] Video Expiry: Notified ${count} landlords.`);
    return NextResponse.json({ success: true, count });
  } catch (error: any) {
    console.error('Video expiry cron error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}