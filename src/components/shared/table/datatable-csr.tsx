import { useState } from 'react';
import { Slot } from '@radix-ui/react-slot';
import {
    ColumnDef,
    ColumnFiltersState,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    SortingState,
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
    totalRecords: number;
    pageSize: number;
    pageSizeOptions?: Array<number>;
    isLoading: boolean;
    numOfSkeletonColumns?: number;
    numOfSkeletonRows?: number;
    showColumnFilter?: boolean;
    columnVisibility?: any;
    setColumnVisibility?: any;
    PostSlot?: React.ReactNode;
    onRowClick?: (row: TData) => void;
    PreSlot?: React.ReactNode;
    placeholderText?: string;
    isSearchable?: boolean;
    showHeader?: boolean;
    showPagination?: boolean;
    noDataClassName?: string;
    noDataText: keyof typeof noIndicationData;
    enableVirtualization?: boolean;
    estimatedRowHeight?: number;
    tableHeight?: string;
    columnFilters?: ColumnFiltersState;
    setColumnFilters?: (
        updater: ColumnFiltersState | ((old: ColumnFiltersState) => ColumnFiltersState),
    ) => void;
}

export default function DataTableCSR<TData, TValue>({
    columns,
    data,
    totalRecords,
    pageSize,
    pageSizeOptions,
    isLoading = false,
    showColumnFilter = true,
    columnVisibility,
    setColumnVisibility,
    PostSlot,
    onRowClick,
    PreSlot,
    numOfSkeletonColumns = 7,
    numOfSkeletonRows = 14,
    placeholderText = 'Search...',
    isSearchable = true,
    showHeader = true,
    showPagination = true,
    noDataText,
    noDataClassName = '',
    enableVirtualization = false,
    estimatedRowHeight = 53,
    tableHeight = '600px',
    columnFilters,
    setColumnFilters,
}: DataTableProps<TData, TValue>) {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState('');
    // const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            globalFilter,
        },
        initialState: {
            pagination: {
                pageSize,
            },
        },
        enableRowSelection: true,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    return (
        // <div className="rounded-tx-xs min-w-full overflow-auto border">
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
                <div className="w-full overflow-hidden">
                    <DataTableSkeleton
                        columns={numOfSkeletonColumns}
                        rows={numOfSkeletonRows}
                        enableVirtualization={enableVirtualization}
                        estimatedRowHeight={estimatedRowHeight}
                        tableHeight={tableHeight}
                    />
                </div>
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
                                table={table}
                                totalRecords={totalRecords}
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

//  <DataTableCSR
//      data={data || defaultData}
//      columns={columns}
//      pageSizeOptions={[5, 10, 20, 30]}
//      pageSize={10}
//      totalRecords={data.length}
//      isLoading={false}
//      columnVisibility={columnVisibility}
//      setColumnVisibility={setColumnVisibility}
//  />;
