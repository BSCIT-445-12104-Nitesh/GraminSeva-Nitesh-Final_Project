import { supabase } from '../lib/supabase';

export interface UserProfile {
  id: string;
  user_id: string;
  full_name: string;
  village: string;
  state: string;
  latitude: number;
  longitude: number;
}

export async function updateUserProfile(profile: Partial<UserProfile>) {
  const { data: user } = await supabase.auth.getUser();
  if (!user) throw new Error('No user logged in');

  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      user_id: user.user.id,
      ...profile,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getUserProfile() {
  const { data: user } = await supabase.auth.getUser();
  if (!user) throw new Error('No user logged in');

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.user.id)
    .single();

  if (error) throw error;
  return data;
}
