import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { adminSupabase } from '@/lib/supabase/admin';
import { env } from '@/lib/env';

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get('x-razorpay-signature');

    // 1. Verify signature
    const expectedSignature = crypto
      .createHmac('sha256', env.RAZORPAY_WEBHOOK_SECRET)
      .update(rawBody)
      .digest('hex');

    if (expectedSignature !== signature) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    const event = JSON.parse(rawBody);

    // 2. Handle payment.captured
    if (event.event === 'payment.captured') {
      const payment = event.payload.payment.entity;
      const { listing_id, student_id, unlock_type } = payment.notes;

      // Idempotency check: check if transaction already success
      const { data: existing } = await adminSupabase
        .from('transactions')
        .select('id')
        .eq('razorpay_payment_id', payment.id)
        .single();

      if (existing) {
        return NextResponse.json({ status: 'already_processed' });
      }

      // 3. Execute transactional RPC
      const { error: rpcError } = await adminSupabase.rpc('handle_payment_success', {
        p_listing_id: listing_id,
        p_student_id: student_id,
        p_payment_id: payment.id,
        p_order_id: payment.order_id,
        p_amount: payment.amount,
        p_unlock_type: unlock_type
      });

      if (rpcError) {
        console.error('RPC Error:', rpcError);
        throw rpcError;
      }

      // 4. Trigger Lead Notification (internal)
      // This would ideally be a call to /api/notifications/lead
      // For now, the lead is already inserted in the RPC.
    }

    return NextResponse.json({ status: 'ok' });

  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook failed' }, { status: 500 });
  }
}