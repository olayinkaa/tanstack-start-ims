import { createFileRoute, Outlet } from '@tanstack/react-router';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import TopHeader from '@/components/layout/header/top-header';
import AppSidebar from '@/components/layout/sidebar/app-sidebar';

export const Route = createFileRoute('/(protected)')({
    component: RouteComponent,
});

function RouteComponent() {
    return (
        <SidebarProvider
            style={
                {
                    '--sidebar-width': '250px',
                } as React.CSSProperties
            }
        >
            <AppSidebar variant="inset" />
            <SidebarInset className="overflow-y-auto">
                <TopHeader />
                <div className="bg-grey-50 flex flex-1 flex-col">
                    <Outlet />
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
