import { supabase } from './client';

export async function signInWithGoogle() {
  return supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/auth/role-select`
    }
  });
}

export async function signOut() {
  await supabase.auth.signOut();
  window.location.href = '/';
}

export async function getCurrentUser() {
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) return null;

  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('role, college_id, full_name, phone')
    .eq('id', user.id)
    .single();

  if (profileError && profileError.code !== 'PGRST116') {
    console.error('Error fetching user profile:', profileError);
  }

  return { user, profile: profile || null };
}

export async function setUserRole(userId: string, role: string, collegeName?: string, phone?: string) {
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) throw new Error('Not authenticated');

  const full_name = user.user_metadata?.full_name || '';

  // Handle college logic if needed, but for now we just save the role and phone
  const { error } = await supabase
    .from('users')
    .upsert({
      id: userId,
      role,
      phone,
      full_name,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'id'
    });

  if (error) throw error;
  return true;
}