import { NextResponse } from 'next/server';
import { adminSupabase } from '@/lib/supabase/admin';
import { sendReviewReminder } from '@/lib/email';

export async function GET(req: Request) {
  try {
    // 1. Cron Auth
    const authHeader = req.headers.get('Authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Query listing_unlocks with moved_in_at > 30 days ago and no reminder sent
    const { data: unlocks, error } = await adminSupabase
      .from('listing_unlocks')
      .select('id, student_id, listing_id, moved_in_at, users!student_id(full_name, email), listings!listing_id(title)')
      .not('moved_in_at', 'is', null)
      .is('review_reminded_at', null)
      .lt('moved_in_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

    if (error) throw error;
    if (!unlocks || unlocks.length === 0) {
      return NextResponse.json({ message: 'No review reminders to send' });
    }

    // 3. Process each reminder
    let count = 0;
    for (const unlock of unlocks) {
      const student = (unlock as any).users;
      const listing = (unlock as any).listings;
      
      if (student?.email) {
        await sendReviewReminder(
          student.email,
          student.full_name,
          listing.title,
          unlock.listing_id
        );

        // Update unlock record
        await adminSupabase
          .from('listing_unlocks')
          .update({ review_reminded_at: new Date().toISOString() })
          .eq('id', unlock.id);
        
        count++;
      }
    }

    console.log(`[CRON] Review Reminder: Notified ${count} students.`);
    return NextResponse.json({ success: true, count });
  } catch (error: any) {
    console.error('Review reminder cron error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}