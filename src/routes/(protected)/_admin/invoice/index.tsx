import { createFileRoute } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { PageContainer } from '@/components/shared/general/container';
import InvoiceTable from '../-component/invoice-table';

const getInvoices = createServerFn({ method: 'GET' }).handler(async () => {
    const res = await fetch('http://localhost:2026/api/invoice');
    return res.json();
});

export const Route = createFileRoute('/(protected)/_admin/invoice/')({
    component: InvoiceComponent,
    loader: async () => {
        // You can fetch data here if needed
        console.log('Fetching invoices...');
        const res = await getInvoices();
        return res;
    },
});

function InvoiceComponent() {
    const data = Route.useLoaderData();
    return (
        <PageContainer className="mt-5 flex flex-col gap-5">
            <pre>{JSON.stringify(data, null, 2)}</pre>
            <InvoiceTable data={[]} />
        </PageContainer>
    );
}
