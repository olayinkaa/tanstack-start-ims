import { useRef } from "react";
import { flexRender, Table as TTable } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { cn } from "@/lib/utils";
import {
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

interface DataTableProps<TData> {
    table: TTable<TData>;
    showFooter?: boolean;
    onRowClick?: (row: TData) => void;
    enableVirtualization?: boolean;
    estimatedRowHeight?: number;
    tableHeight?: string;
}

export default function Datatable<TData>({
    table,
    showFooter = false,
    onRowClick = undefined,
    enableVirtualization = false,
    estimatedRowHeight = 53,
    tableHeight = "600px",
}: DataTableProps<TData>) {
    const tableContainerRef = useRef<HTMLDivElement>(null);
    const rows = table?.getRowModel().rows;

    const rowVirtualizer = useVirtualizer({
        count: rows.length,
        getScrollElement: () => tableContainerRef.current,
        estimateSize: () => estimatedRowHeight,
        overscan: 10,
        enabled: enableVirtualization,
    });

    const virtualRows = rowVirtualizer.getVirtualItems();
    const totalSize = rowVirtualizer.getTotalSize();

    const paddingTop = virtualRows.length > 0 ? virtualRows[0]?.start || 0 : 0;
    const paddingBottom =
        virtualRows.length > 0
            ? totalSize - (virtualRows[virtualRows.length - 1]?.end || 0)
            : 0;
    return (
        <div className="rounded-none">
            <div
                ref={tableContainerRef}
                className="overflow-auto"
                style={{
                    height: enableVirtualization ? tableHeight : "auto",
                }}
            >
                <Table className="min-w-full table-auto">
                    <TableHeader className="rounded-none border-0 bg-[#FAFAFA]">
                        {table?.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id} className="border-none">
                                {headerGroup.headers.map((header) => (
                                    <TableHead
                                        key={header.id}
                                        // style={{ width: header.getSize() }}
                                        colSpan={header.colSpan}
                                        className="text-pxs font-medium"
                                    >
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                  header.column.columnDef.header,
                                                  header.getContext()
                                              )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {enableVirtualization && paddingTop > 0 && (
                            <tr>
                                <td style={{ height: `${paddingTop}px` }} />
                            </tr>
                        )}
                        {enableVirtualization
                            ? virtualRows?.map((virtualRow) => {
                                  const row = rows[virtualRow.index];
                                  return (
                                      <TableRow
                                          key={row.id}
                                          // data-state={row?.getIsSelected() && "selected"}
                                          //   onClick={() => onRowClick?.(row.original)}
                                          onClick={
                                              onRowClick
                                                  ? () => onRowClick(row.original)
                                                  : undefined
                                          }
                                          //   onDoubleClick={() => onRowClick?.(row.original)}
                                          className={cn(
                                              "hover:bg-primary-25",
                                              onRowClick
                                                  ? "cursor-pointer"
                                                  : "cursor-default"
                                          )}
                                          data-index={virtualRow.index}
                                      >
                                          {row?.getVisibleCells()?.map((cell) => (
                                              <TableCell
                                                  className={cn(
                                                      "text-psm h-18",
                                                      onRowClick
                                                          ? "cursor-pointer"
                                                          : "cursor-default"
                                                  )}
                                                  key={cell.id}
                                                  onClick={(e) => {
                                                      // ✅ prevent row click if this is the actions column
                                                      if (
                                                          ["actions"].includes(
                                                              cell.column.id
                                                          )
                                                      ) {
                                                          e.stopPropagation();
                                                      }
                                                  }}
                                              >
                                                  {flexRender(
                                                      cell.column.columnDef.cell,
                                                      cell.getContext()
                                                  )}
                                              </TableCell>
                                          ))}
                                      </TableRow>
                                  );
                              })
                            : rows?.map((row) => (
                                  <TableRow
                                      key={row.id}
                                      // data-state={row?.getIsSelected() && "selected"}
                                      //   onClick={() => onRowClick?.(row.original)}
                                      className={cn(
                                          "hover:bg-primary-25",
                                          onRowClick ? "cursor-pointer" : "cursor-default"
                                      )}
                                      onClick={
                                          onRowClick
                                              ? () => onRowClick(row.original)
                                              : undefined
                                      }
                                      //   onDoubleClick={() => onRowClick?.(row.original)}
                                  >
                                      {row?.getVisibleCells()?.map((cell) => (
                                          <TableCell
                                              className={cn(
                                                  "text-psm h-18",
                                                  onRowClick
                                                      ? "cursor-pointer"
                                                      : "cursor-default"
                                              )}
                                              key={cell.id}
                                              onClick={(e) => {
                                                  // ✅ prevent row click if this is the actions column
                                                  if (
                                                      ["actions"].includes(cell.column.id)
                                                  ) {
                                                      e.stopPropagation();
                                                  }
                                              }}
                                          >
                                              {flexRender(
                                                  cell.column.columnDef.cell,
                                                  cell.getContext()
                                              )}
                                          </TableCell>
                                      ))}
                                  </TableRow>
                              ))}
                        {enableVirtualization && paddingBottom > 0 && (
                            <tr>
                                <td style={{ height: `${paddingBottom}px` }} />
                            </tr>
                        )}
                    </TableBody>
                    {showFooter && (
                        <TableFooter>
                            {table?.getFooterGroups()?.map((footerGroup) => (
                                <TableRow key={footerGroup.id} className="">
                                    {footerGroup.headers.map((header) => (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                      header.column.columnDef.header,
                                                      header.getContext()
                                                  )}
                                        </TableHead>
                                    ))}
                                </TableRow>
                            ))}
                        </TableFooter>
                    )}
                </Table>
            </div>
        </div>
    );
}
