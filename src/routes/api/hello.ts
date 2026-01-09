// routes/hello.ts
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/api/hello')({
    server: {
        handlers: {
            // GET: ({ request }) => {
            GET: () => {
                return Response.json({ message: 'Hello, World!' });
            },
        },
    },
});
