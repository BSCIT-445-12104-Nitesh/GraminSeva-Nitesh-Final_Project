import { supabase } from '../lib/supabase';

export interface Announcement {
    id: string;
    title: string;
    content: string;
    image_url?: string;
    file_url?: string;
    file_type?: string;
    created_at: string;
    updated_at: string;
}

export async function getAnnouncements(limit: number = 10) {
    try {
        const { data, error } = await supabase
            .from('announcements')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(limit);

        if (error) throw error;
        return data || [];
    } catch (error: any) {
        console.error('Error fetching announcements:', error);
        return [];
    }
}

export async function getLatestAnnouncements(limit: number = 5) {
    return getAnnouncements(limit);
}

export async function deleteAnnouncement(id: string) {
    try {
        const { error } = await supabase
            .from('announcements')
            .delete()
            .eq('id', id);

        if (error) throw error;
        return { success: true };
    } catch (error: any) {
        console.error('Error deleting announcement:', error);
        throw new Error(error.message || 'Failed to delete announcement');
    }
}
