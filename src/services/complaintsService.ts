import { supabase } from '../lib/supabase';

export interface Complaint {
  id?: string;
  user_id?: string;
  profile_id?: string;
  title: string;
  description: string;
  category: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'rejected';
  village?: string;
  state?: string;
  created_at?: string;
  updated_at?: string;
  profiles?: {
    full_name: string;
    village: string;
    state: string;
  };
}

export async function createComplaint(complaint: Omit<Complaint, 'id' | 'user_id' | 'profile_id' | 'status' | 'created_at' | 'updated_at'>) {
  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError) {
      console.error('Authentication error:', userError);
      throw new Error('Authentication failed. Please try logging in again.');
    }
    
    if (!user || !user.id) {
      console.error('No authenticated user found');
      throw new Error('Please log in to submit a complaint.');
    }

    // Get user's profile information
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, village, state')
      .eq('user_id', user.id)
      .single();

    if (profileError) {
      if (profileError.code === 'PGRST116') {
        throw new Error('Please complete your profile before submitting a complaint');
      }
      throw profileError;
    }
    if (!profile) throw new Error('Profile not found');

    console.log('Creating complaint with profile:', profile);

    // Create complaint with profile information
    const { data: insertedData, error: insertError } = await supabase
      .from('complaints')
      .insert([
        {
          user_id: user.id,
          profile_id: profile.id,
          ...complaint,
          village: profile.village || null,
          state: profile.state || null,
          status: 'pending',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ])
      .select(`
        *,
        profiles:profile_id (full_name, village, state)
      `)
      .single();

    if (insertError) {
      console.error('Insert error:', insertError);
      throw insertError;
    }
    if (!insertedData) throw new Error('Failed to create complaint');

    console.log('Created complaint:', insertedData);
    return insertedData;
  } catch (error: any) {
    console.error('Error creating complaint:', error);
    throw new Error(error.message || 'Failed to create complaint');
  }
}

export async function getUserComplaints() {
  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError) throw new Error('Authentication error');
    if (!user) throw new Error('No user logged in');

    const { data, error } = await supabase
      .from('complaints')
      .select(`
        *,
        profiles:profile_id (full_name, village, state)
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    console.log('User complaints:', data);
    return data || [];
  } catch (error: any) {
    console.error('Error fetching complaints:', error);
    throw new Error(error.message || 'Failed to fetch complaints');
  }
}

export async function getComplaintById(id: string) {
  try {
    const { data, error } = await supabase
      .from('complaints')
      .select(`
        *,
        profiles!fk_profile (full_name, village, state)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    if (!data) throw new Error('Complaint not found');

    return data;
  } catch (error: any) {
    console.error('Error fetching complaint:', error);
    throw new Error(error.message || 'Failed to fetch complaint');
  }
}
