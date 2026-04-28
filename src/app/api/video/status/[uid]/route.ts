import { NextResponse } from 'next/server';
import { adminSupabase } from '@/lib/supabase/admin';

export async function GET(
  req: Request,
  { params }: { params: { uid: string } }
) {
  const { uid } = params;

  const { data, error } = await adminSupabase
    .from('listings')
    .select('video_verified, status')
    .eq('video_uid', uid)
    .single();

  if (error || !data) {
    return NextResponse.json({ verified: false });
  }

  return NextResponse.json({ 
    verified: data.video_verified,
    status: data.status 
  });
}