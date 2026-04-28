import { NextResponse } from 'next/server';
import { adminSupabase } from '@/lib/supabase/admin';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get('webhook-signature');
    const secret = process.env.CLOUDFLARE_WEBHOOK_SECRET;

    // 1. Verify signature if secret is set
    if (secret && signature) {
      const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(rawBody)
        .digest('hex');
      
      if (expectedSignature !== signature) {
        return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
      }
    }

    const body = JSON.parse(rawBody);

    // 2. Handle stream.video.finished (or ready)
    if (body.status?.state === 'ready') {
      const videoUid = body.uid;
      const duration = body.duration; // in seconds

      // 3. Duration check (Min 3 mins = 180s)
      if (duration < 180) {
        await adminSupabase
          .from('listings')
          .update({ status: 'draft', video_verified: false })
          .eq('video_uid', videoUid);
        
        // Mock email sending: Send "video too short" email
        console.log(`Video ${videoUid} too short: ${duration}s. Reverting to draft.`);
        return NextResponse.json({ status: 'rejected_too_short' });
      }

      // 4. Update listing to pending for human review
      const { error } = await adminSupabase
        .from('listings')
        .update({ 
          status: 'pending', 
          video_verified: true,
          video_url: `https://customer-xxx.cloudflarestream.com/${videoUid}/iframe`,
          video_uploaded_at: new Date().toISOString()
        })
        .eq('video_uid', videoUid);

      if (error) throw error;
      console.log(`Listing with video ${videoUid} is now pending review.`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Video Webhook error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}