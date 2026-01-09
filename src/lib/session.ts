// utils/session.ts
import { useSession } from '@tanstack/react-start/server';

type SessionData = {
    user?: {
        id: string;
        email: string;
        name: string;
        username: string;
        roles: Array<string>;
        permissions: Array<string>;
    };
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: number;
};

export function useAppSession() {
    return useSession<SessionData>({
        // Session configuration
        name: 'app-session',
        password: process.env.AUTH_SECRET!, // At least 32 characters
        // Optional: customize cookie settings
        cookie: {
            secure: process.env.COOKIE_SECURE === 'true',
            sameSite: 'lax',
            httpOnly: true,
        },
    });
}
