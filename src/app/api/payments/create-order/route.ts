import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { adminSupabase } from '@/lib/supabase/admin';
import Razorpay from 'razorpay';
import { env } from '@/lib/env';
import { PRICES } from '@/lib/razorpay';
import { z } from 'zod';

const UnlockPaymentSchema = z.object({
  listing_id: z.string().uuid(),
  unlock_type: z.enum(['single', 'duo', 'bundle', 'week'])
});

const razorpay = new Razorpay({
  key_id: env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  key_secret: env.RAZORPAY_KEY_SECRET,
});

export async function POST(req: Request) {
  try {
    // 1. Auth check
    const authHeader = req.headers.get('Authorization');
    const { data: { user } } = await adminSupabase.auth.getUser(authHeader?.split(' ')[1] || '');
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Rate limiting
    const { success } = await paymentLimiter.limit(user.id);
    if (!success) {
      return NextResponse.json({ error: 'Too many requests. Please try again in an hour.' }, { status: 429 });
    }

    // 2. Validate body
    const body = await req.json();
    const result = UnlockPaymentSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }
    const { listing_id, unlock_type } = result.data;

    // 3. Check existing unlock
    const { count } = await adminSupabase
      .from('listing_unlocks')
      .select('*', { count: 'exact', head: true })
      .eq('student_id', user.id)
      .eq('listing_id', listing_id);

    if ((count || 0) > 0) {
      return NextResponse.json({ already_unlocked: true });
    }

    // 4. Create Razorpay order
    const amount = PRICES[unlock_type];
    const options = {
      amount,
      currency: 'INR',
      receipt: `rcpt_${Date.now()}`,
      notes: {
        listing_id,
        student_id: user.id,
        unlock_type
      }
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key: env.NEXT_PUBLIC_RAZORPAY_KEY_ID
    });

  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}