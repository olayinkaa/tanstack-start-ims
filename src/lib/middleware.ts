import { createMiddleware } from '@tanstack/react-start';
import { useAppSession } from '@/lib/session';

export const authMiddleware = createMiddleware().server(async ({ next }) => {
    const session = await useAppSession();

    if (!session.data.accessToken) {
        throw new Error('Unauthorized');
    }

    // Pass user info to the context for use in loaders
    return next({
        context: {
            user: session.data.user,
            token: session.data.accessToken,
        },
    });
});

export const requestLogger = createMiddleware().server(async ({ request, next }) => {
    const startTime = Date.now();
    const timestamp = new Date().toISOString();

    console.log(`[${timestamp}] ${request.method} ${request.url} - Starting`);

    try {
        const result = await next();
        const duration = Date.now() - startTime;

        console.log(
            `[${timestamp}] ${request.method} ${request.url} - ${result.response.status} (${duration}ms)`,
        );

        return result;
    } catch (error) {
        const duration = Date.now() - startTime;
        console.error(
            `[${timestamp}] ${request.method} ${request.url} - Error (${duration}ms):`,
            error,
        );
        throw error;
    }
});
