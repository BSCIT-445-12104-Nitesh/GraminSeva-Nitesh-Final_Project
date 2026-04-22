import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export function AdminProtectedLayout() {
    const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAdminStatus();
    }, []);

    async function checkAdminStatus() {
        try {
            const { data: { user }, error: userError } = await supabase.auth.getUser();

            if (userError || !user) {
                setIsAdmin(false);
                setLoading(false);
                return;
            }

            // Check if user has admin privileges in their profile
            const { data: profile, error: profileError } = await supabase
                .from('profiles')
                .select('is_admin')
                .eq('user_id', user.id)
                .single();

            if (profileError) {
                console.error('Error checking admin status:', profileError);
                setIsAdmin(false);
            } else {
                setIsAdmin(profile?.is_admin === true);
            }
        } catch (error) {
            console.error('Error in admin check:', error);
            setIsAdmin(false);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#f58634] mx-auto"></div>
                    <p className="mt-4 text-gray-600">Verifying admin access...</p>
                </div>
            </div>
        );
    }

    if (isAdmin === false) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}
