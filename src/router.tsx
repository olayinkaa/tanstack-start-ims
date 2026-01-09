import { createRouter } from '@tanstack/react-router';
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query';
import { DefaultCatchBoundary } from './components/shared/general/default-catch-boundary';
import { NotFound } from './components/shared/general/not-found';
import { createQueryClient } from './lib/query-client';
// Import the generated route tree
import { routeTree } from './routeTree.gen';


// Create a new router instance
export const getRouter = () => {
    const queryClient = createQueryClient();
    const router = createRouter({
        routeTree,
        context: {
            queryClient,
            user: null,
        },
        // defaultPreloadStaleTime: 0,
        defaultPreload: 'intent',
        // defaultErrorComponent: ({ error }) => <div>Error: {String(error)}</div>,
        // defaultPendingComponent: () => <div>Loading...</div>,
        defaultErrorComponent: DefaultCatchBoundary,
        defaultNotFoundComponent: () => <NotFound />,
        scrollRestoration: true,
    });
    setupRouterSsrQueryIntegration({
        router,
        queryClient,
    });

    return router;
};

// declare module '@tanstack/react-router' {
//     interface Register {
//         router: ReturnType<typeof getRouter>;
//     }
// }