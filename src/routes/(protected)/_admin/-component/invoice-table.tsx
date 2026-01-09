'use client';

import { useMemo, useState } from 'react';
// import { useGetInvoices } from '@/@service/efirs/invoice';
import { Link } from '@tanstack/react-router';
import { ColumnDef, PaginationState, VisibilityState } from '@tanstack/react-table';
import { InvoiceData } from '@/types/data';
import { formatDate } from '@/lib/helpers';
// import { getTableStatus } from '@/lib/table-status';
// import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import TableContainer from '@/components/shared/general/container';
import DataTableSSR from '@/components/shared/table/datatable-ssr';

export default function InvoiceTable({ data }: { data: Array<any> }) {
    const defaultData = useMemo(() => [], []);
    const [searchText, setSearchText] = useState('');
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

    const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 10,
    });

    // const fetchDataOptions = useMemo(() => {
    //     const params: any = {
    //         page: pageIndex + 1,
    //         size: pageSize,
    //     };

    //     if (searchText) {
    //         params.search = searchText;
    //     }

    //     return params;
    // }, [pageIndex, pageSize, searchText]);

    // const { data, isLoading } = useGetInvoices(fetchDataOptions);

    const pagination = useMemo(() => {
        return {
            pageIndex,
            pageSize,
        };
    }, [pageIndex, pageSize]);

    const columns = useMemo<Array<ColumnDef<InvoiceData>>>(
        () => [
            {
                accessorKey: 'irn',
                header: 'IRN',
                cell: ({ row }) => {
                    const invoice = row.original;
                    return <span> {invoice.irn || 'N/A'} </span>;
                },
            },
            {
                accessorKey: 'issue_date',
                header: 'Issue Date',
                cell: ({ row }) => {
                    const invoice = row.original;
                    return <span> {formatDate(invoice.issue_date)} </span>;
                },
            },
            {
                accessorKey: 'due_date',
                header: 'Sync Date',
                cell: ({ row }) => {
                    const invoice = row.original;
                    return <span> {formatDate(invoice.due_date)} </span>;
                },
            },
            // {
            //     accessorKey: 'payment_status',
            //     header: 'Payment Status',
            //     cell: ({ row }) => {
            //         const rowStatus = row.getValue('payment_status');
            //         const statusInfo = getTableStatus(rowStatus as any);
            //         return (
            //             <Badge variant={statusInfo.variant as any}>
            //                 {statusInfo.title}
            //             </Badge>
            //         );
            //     },
            // },
            {
                accessorKey: 'sign_status',
                header: 'Sign Status',
                cell: ({ row }) => {
                    const invoice = row.original;
                    console.log({ invoice });

                    return <span> {invoice.sign_status ? 'True' : 'False'} </span>;
                },
            },
            {
                header: 'Action',
                id: 'Action',
                cell: ({ row }) => {
                    const invoiceId = row.original.id;
                    return (
                        <Link
                            to="/invoice/$invoiceId"
                            params={{ invoiceId: String(invoiceId) }}
                            className={buttonVariants({
                                className:
                                    'text-primary bg-[#E9F1FF]! hover:cursor-pointer hover:bg-[#E9F1FF]',
                                size: 'sm',
                                variant: 'outline',
                            })}
                        >
                            View More
                        </Link>
                    );
                },
            },
        ],
        [],
    );

    return (
        <>
            <TableContainer>
                <DataTableSSR
                    data={defaultData}
                    columns={columns}
                    pageCount={0}
                    totalRecords={0}
                    pagination={pagination}
                    setPagination={setPagination}
                    // isLoading={isLoading}
                    noDataText="invoice"
                    setSearchText={setSearchText}
                    pageSizeOptions={[5, 10, 20, 30, 50]}
                    columnVisibility={columnVisibility}
                    setColumnVisibility={setColumnVisibility}
                />
            </TableContainer>
        </>
    );
}
