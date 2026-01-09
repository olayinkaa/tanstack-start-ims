import { createFileRoute } from '@tanstack/react-router';
import { useAppSession } from '@/lib/session';

export const Route = createFileRoute('/api/auth/session')({
    server: {
        handlers: {
            GET: async () => {
                const session = await useAppSession();
                const { refreshToken: _, ...rest } = session.data;
                return Response.json(rest);
            },
        },
    },
});
