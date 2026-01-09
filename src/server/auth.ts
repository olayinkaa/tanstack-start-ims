import config from '@/config';
// import { redirect } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { AuthResponse } from '@/types/base';
import { logger } from '@/lib/logger';
import { useAppSession } from '@/lib/session';
import { decodeToken } from '@/lib/utils';

export const loginFn = createServerFn({ method: 'POST' })
    .inputValidator((data: { username: string; password: string }) => data)
    .handler(async ({ data }) => {
        // 1. Call your custom backend
        const response = await fetch(`${config.apiBaseUrl}/api/v1/ims/token`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        const dataOrError: AuthResponse = await response.json();

        if (!response.ok) {
            logger('error', `POST ${config.apiBaseUrl}/api/v1/ims/token`, {
                category: 'auth',
                error: dataOrError,
            });
            throw dataOrError;
        }

        // 2. Decode the token to get user info
        const decodedToken = decodeToken(dataOrError.data.access_token);
        if (!decodedToken) {
            logger('error', 'Failed to decode token');
            throw new Error('Failed to decode token');
        }

        // 3. Save to secure HTTP-only session cookie
        const session = await useAppSession();
        await session.update({
            accessToken: dataOrError.data.access_token,
            refreshToken: dataOrError.data.refresh_token,
            user: {
                id: decodedToken.user_id,
                email: decodedToken.user_email,
                name: decodedToken.name,
                username: decodedToken.username,
                roles: decodedToken.roles,
                permissions: decodedToken.authorities,
            },
            expiresAt: decodedToken.exp * 1000,
        });
        // throw redirect({ to: '/dashboard' });
        logger('info', 'User logged in', {
            userId: decodedToken.user_id,
            category: 'auth',
        });
        return { success: true, data: session.data.user };
    });

export const logoutFn = createServerFn({ method: 'POST' }).handler(async () => {
    const session = await useAppSession();
    await session.clear();
    return { success: true };
});

export const getCurrentUser = createServerFn({ method: 'GET' }).handler(async () => {
    const session = await useAppSession();
    return session.data.user || null;
});
