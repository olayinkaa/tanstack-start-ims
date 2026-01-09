import { lazy } from 'react';
import { createFileRoute, Link, Outlet, redirect } from '@tanstack/react-router';
import { z } from 'zod';
import etzlogo from '@/assets/images/jpg/etz-logo.jpg';

// import { PageContainer } from '@/components/shared/general/container';
const BgLoginIcon = lazy(() => import('@/assets/icons/bg-login'));

const loginSearchSchema = z.object({
    redirect: z.string().optional().catch(''),
});

export const Route = createFileRoute('/(public)')({
    validateSearch: (search) => loginSearchSchema.parse(search),
    beforeLoad: ({ context, search }) => {
        if (context.user) {
            throw redirect({
                to: search.redirect || '/dashboard',
                replace: true,
            });
        }
    },
    component: HomeComponent,
});

function HomeComponent() {
    return (
        <div className="relative flex h-screen w-screen flex-col">
            <div className="border-border bg-background flex items-center justify-between gap-2 border-b p-5">
                <div className="flex space-x-2">
                    <img
                        src={etzlogo}
                        alt="logo"
                        className="h-7 w-7 rounded-lg bg-zinc-300"
                    />
                    <span className="text-foreground text-xl font-bold md:flex">
                        IntegratedMS
                    </span>
                </div>
                {/* <ThemeToggle /> */}
            </div>
            <section className="bg-background text-foreground relative grid flex-1 grid-cols-2 py-5">
                <div className="flex flex-col items-center justify-center">
                    <Outlet />
                </div>
                <div className="aspect-w-[1/4] aspect-h-[1/4] flex h-full w-full justify-center">
                    <BgLoginIcon />
                </div>
            </section>
            <div className="bg-secondary text-foreground flex justify-evenly p-4">
                <div className="space-x-1">
                    <span>Copyright © eTranzact International Plc,</span>
                    <span>{new Date().getFullYear()}.</span>
                </div>
                <span>Think fast, Act faster, Work smartest, Innovate and Dominate</span>
            </div>
        </div>
    );
}
