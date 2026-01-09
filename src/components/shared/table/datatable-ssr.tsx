import { useEffect, useState } from 'react';
import { Slot } from '@radix-ui/react-slot';
import {
    ColumnDef,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    OnChangeFn,
    PaginationState,
    useReactTable,
} from '@tanstack/react-table';
import { noIndicationData } from '@/lib/data';
import { cn } from '@/lib/utils';
import NoDataIndication from '../general/no-data-indication';
import Datatable from './datatable';
import DataTablePagination from './datatable-pagination';
import DatatableSearchInput from './datatable-search-input';
import { DataTableSkeleton } from './datatable-skeleton';
import DatatableViewOptions from './datatable-view-options';

interface DataTableProps<TData, TValue> {
    columns: Array<ColumnDef<TData, TValue>>;
    data: Array<TData>;
    pagination: any;
    pageCount: number;
    totalRecords: number;
    pageSizeOptions: Array<number>;
    isLoading?: boolean;
    isSearchable?: boolean;
    showFooter?: boolean;
    showHeader?: boolean;
    showPagination?: boolean;
    setPagination: OnChangeFn<PaginationState>;
    setSearchText?: React.Dispatch<React.SetStateAction<string>>;
    placeholderText?: string;
    columnVisibility?: any;
    setColumnVisibility?: any;
    showFilter?: boolean;
    showColumnFilter?: boolean;
    numOfSkeletonColumns?: number;
    numOfSkeletonRows?: number;
    PostSlot?: React.ReactNode;
    PreSlot?: React.ReactNode;
    rowSelection?: any;
    setRowSelection?: any;
    noDataClassName?: string;
    noDataText: keyof typeof noIndicationData;
    selectionKey?: string;
    enableRowSelection?: boolean | ((arg: any) => boolean);
    onRowClick?: (row: TData) => void;
    enableVirtualization?: boolean;
    estimatedRowHeight?: number;
    tableHeight?: string;
}

export default function DataTableSSR<TData, TValue>({
    columns,
    data,
    pagination,
    setPagination,
    setSearchText,
    placeholderText = 'Search...',
    pageCount,
    totalRecords,
    pageSizeOptions,
    isLoading = false,
    isSearchable = true,
    showPagination = true,
    showHeader = true,
    columnVisibility,
    setColumnVisibility,
    showColumnFilter = true,
    numOfSkeletonColumns = 7,
    numOfSkeletonRows = 14,
    PostSlot,
    PreSlot,
    rowSelection,
    setRowSelection,
    noDataText,
    noDataClassName = '',
    selectionKey = 'id',
    enableRowSelection = true,
    onRowClick = undefined,
    enableVirtualization = false,
    estimatedRowHeight = 53,
    tableHeight = '600px',
}: DataTableProps<TData, TValue>) {
    const [globalFilter, setGlobalFilter] = useState('');

    const table = useReactTable({
        data,
        columns,
        state: {
            columnVisibility,
            globalFilter,
            pagination,
            rowSelection,
        },
        pageCount,
        onPaginationChange: setPagination,
        onGlobalFilterChange: setGlobalFilter,
        manualPagination: true,
        manualFiltering: true,
        onColumnVisibilityChange: setColumnVisibility,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        enableRowSelection: enableRowSelection,
        onRowSelectionChange: setRowSelection,
        getRowId: (originalRow: any) => originalRow?.[selectionKey],
        autoResetPageIndex: false,
    });

    useEffect(() => {
        table.resetPageIndex(true);
    }, [table, pagination.pageSize, globalFilter]);

    useEffect(() => {
        if (setSearchText) {
            setSearchText(globalFilter);
        }
    }, [globalFilter, setSearchText]);

    return (
        <div className="min-w-full overflow-auto rounded-lg">
            {showHeader && (
                <div
                    className={cn(
                        'flex flex-col items-center justify-between gap-3 rounded-t-lg border-0 bg-[#FAFAFA] p-4 xl:flex-row xl:gap-0',
                        isSearchable ? 'justify-between' : 'justify-end',
                        PreSlot && 'justify-between',
                        {
                            'border-b': data?.length > 0 || false,
                        },
                    )}
                >
                    {isSearchable && (
                        <div className="w-3/4 xl:w-1/3">
                            <DatatableSearchInput
                                placeholder={placeholderText}
                                value={globalFilter?.trim() ?? ''}
                                onChange={(value) => setGlobalFilter(String(value))}
                                debounce={1000}
                            />
                        </div>
                    )}
                    {PreSlot && (
                        <div className="">
                            <Slot>{PreSlot}</Slot>
                        </div>
                    )}
                    <div className="flex gap-4">
                        <div className="flex items-center gap-3">
                            {PostSlot && <Slot>{PostSlot}</Slot>}
                            {showColumnFilter && <DatatableViewOptions table={table} />}
                        </div>
                    </div>
                </div>
            )}
            {isLoading ? (
                <DataTableSkeleton
                    columns={numOfSkeletonColumns}
                    rows={numOfSkeletonRows}
                    enableVirtualization={enableVirtualization}
                    estimatedRowHeight={estimatedRowHeight}
                    tableHeight={tableHeight}
                />
            ) : table?.getRowModel().rows?.length ? (
                <>
                    <Datatable
                        table={table}
                        onRowClick={onRowClick}
                        enableVirtualization={enableVirtualization}
                        estimatedRowHeight={estimatedRowHeight}
                        tableHeight={tableHeight}
                    />
                    {showPagination && (
                        <div className="px-4 pt-6 pb-4">
                            <DataTablePagination
                                totalRecords={totalRecords}
                                table={table}
                                pageSizeOptions={pageSizeOptions}
                            />
                        </div>
                    )}
                </>
            ) : (
                <NoDataIndication
                    noDataClassName={noDataClassName}
                    noDataText={noDataText}
                />
            )}
        </div>
    );
}
