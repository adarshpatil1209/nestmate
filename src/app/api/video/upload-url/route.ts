import { NextResponse } from 'next/server';
import { adminSupabase } from '@/lib/supabase/admin';
import { uploadLimiter } from '@/lib/ratelimit';

export async function POST(req: Request) {
  try {
    // 1. Auth check
    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.split(' ')[1];
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { data: { user } } = await adminSupabase.auth.getUser(token);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    // 2. Rate limiting
    const { success } = await uploadLimiter.limit(user.id);
    if (!success) {
      return NextResponse.json({ error: 'Too many upload requests. Please try again tomorrow.' }, { status: 429 });
    }

    // 3. Check landlord role in public.users
    const { data: profile } = await adminSupabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'landlord') {
      return NextResponse.json({ error: 'Only landlords can upload videos' }, { status: 403 });
    }

    const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
    const CLOUDFLARE_API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;

    if (!CLOUDFLARE_ACCOUNT_ID || !CLOUDFLARE_API_TOKEN) {
      return NextResponse.json({
        uploadURL: 'https://upload.cloudflare.com/mock', // Fallback for dev
        uid: `mock_${Date.now()}`
      });
    }

    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/stream/direct_upload`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${CLOUDFLARE_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          maxDurationSeconds: 600, // 10 mins max
          creator: user.id,
          requireSignedURLs: false,
          meta: {
             landlord_id: user.id
          }
        }),
      }
    );

    if (!response.ok) {
      const err = await response.json();
      throw new Error(`Cloudflare API error: ${JSON.stringify(err)}`);
    }

    const data = await response.json();
    
    return NextResponse.json({
      uploadURL: data.result.uploadURL,
      uid: data.result.uid,
    });
  } catch (error: any) {
    console.error('Upload URL error:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate upload URL' }, { status: 500 });
  }
}