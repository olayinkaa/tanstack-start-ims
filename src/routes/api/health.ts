import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/api/health')({
    server: {
        handlers: {
            GET: () => {
                const checks = {
                    status: 'healthy',
                    timestamp: new Date().toISOString(),
                    uptime: process.uptime(),
                    memory: process.memoryUsage(),
                    version: process.env.npm_package_version,
                };
                return Response.json(checks);
            },
        },
    },
});
