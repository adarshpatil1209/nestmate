import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { env } from '@/lib/env';

export async function POST(req: Request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    const isVerified = expectedSignature === razorpay_signature;

    return NextResponse.json({ verified: isVerified });

  } catch (error) {
    console.error('Verification error:', error);
    return NextResponse.json({ verified: false }, { status: 500 });
  }
}