import { useState } from 'react';
import { logoutFn } from '@/server/auth';
import { useRouter } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { toast } from 'sonner';

export function useLogout() {
    const [isPending, setIsPending] = useState(false);
    const router = useRouter();
    const logout = useServerFn(logoutFn);

    const handleLogout = async () => {
        try {
            setIsPending(true);
            // 1. Call server function to clear session cookie
            await logout();

            // 2. Clear router cache & re-run all 'beforeLoad' guards
            await router.invalidate();
            // 3. Redirect to login
            await router.navigate({
                to: '/',
                replace: true,
            });

            toast.success('Signed out successfully');
        } catch (error) {
            console.error('Logout failed:', error);
            toast.error('Could not log out. Please try again.');
        } finally {
            setIsPending(false);
        }
    };

    return {
        logout: handleLogout,
        isLoggingOut: isPending,
    };
}
