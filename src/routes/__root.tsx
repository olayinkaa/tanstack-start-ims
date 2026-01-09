import RootProvider from '@/providers';
import { getCurrentUser } from '@/server/auth';
import { TanStackDevtools } from '@tanstack/react-devtools';
import type { QueryClient } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import {
    createRootRouteWithContext,
    HeadContent,
    Outlet,
    Scripts,
} from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import { DefaultCatchBoundary } from '@/components/shared/general/default-catch-boundary';
import { NotFound } from '@/components/shared/general/not-found';
import appCss from '../assets/styles/app.css?url';

export const Route = createRootRouteWithContext<{
    queryClient: QueryClient;
    user: Awaited<ReturnType<typeof getCurrentUser>>;
}>()({
    beforeLoad: async () => {
        const user = await getCurrentUser();
        return { user };
    },
    head: () => ({
        meta: [
            {
                charSet: 'utf-8',
            },
            {
                name: 'viewport',
                content: 'width=device-width, initial-scale=1',
            },
            {
                title: 'FIRS E-invoicing',
            },
        ],
        links: [
            {
                rel: 'stylesheet',
                href: appCss,
            },
        ],
    }),
    errorComponent: DefaultCatchBoundary,
    notFoundComponent: () => <NotFound />,
    component: App,
});

function App() {
    return (
        <RootDocument>
            <RootProvider>
                <Outlet />
            </RootProvider>
        </RootDocument>
    );
}

function RootDocument({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <HeadContent />
            </head>
            <body>
                {/* <Header /> */}
                {children}
                <TanStackDevtools
                    config={{
                        position: 'bottom-right',
                    }}
                    plugins={[
                        {
                            name: 'Tanstack Router',
                            render: <TanStackRouterDevtoolsPanel />,
                        },
                    ]}
                />
                <ReactQueryDevtools initialIsOpen={false} position="bottom" />
                <Scripts />
            </body>
        </html>
    );
}
