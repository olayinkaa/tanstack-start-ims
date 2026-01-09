import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/(protected)/_admin')({
    beforeLoad: ({ context, location }) => {
        if (!context.user) {
            throw redirect({
                to: '/',
                search: { redirect: location.href },
            });
        }
        return {
            user: context.user
        };
    },
});
