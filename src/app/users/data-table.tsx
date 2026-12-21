"use client"

import { useTable, type ColumnDef, type RowData } from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { features, type DataTableFeatures } from "./data-table-features"
import { Button } from "@/components/ui/button"
import { Fragment, useState } from "react"
import UserDetail from "./userDetail"
import type { UserDetails } from "@/services/user"

interface DataTableProps<TData extends RowData> {
    columns: ColumnDef<DataTableFeatures, TData>[]
    data: TData[],
    pageIndex: number;
    pageSize: number;
}

export function DataTable({
    columns,
    data,
    pageIndex,
    pageSize,
}: DataTableProps<UserDetails>) {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const table = useTable({
        features,
        data,
        columns,
        manualPagination: true,
        rowCount: data.length,
        initialState: {
            pagination: {
                pageIndex,
                pageSize,
            },
        },
    })

    return (
        <div className="overflow-hidden rounded-md border">
            <Table>
                <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                                return (
                                    <TableHead key={header.id} style={{ width: header.getSize() }}>
                                        {header.isPlaceholder ? null : (
                                            <table.FlexRender header={header} />
                                        )}
                                    </TableHead>
                                )
                            })}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows?.length ? (
                        table.getRowModel().rows.map((row) => (
                            <Fragment key={row.id}>
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                    className={`cursor-pointer ${expandedId === row.original.user_id ? "bg-gray-200 hover:bg-gray-200" : ""}`}
                                    onClick={() => {
                                        const profileId = row.original.user_id;
                                        console.log("Row clicked:", profileId);
                                        setExpandedId((prevId) =>
                                            prevId === profileId ? null : profileId
                                        );
                                    }}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id} style={{ width: cell.column.getSize() }}>
                                            <table.FlexRender cell={cell} />
                                        </TableCell>
                                    ))}
                                </TableRow>
                                {expandedId === row.original.user_id && (
                                    <TableRow>
                                        <TableCell colSpan={columns.length} className="bg-gray-100">
                                            <UserDetail
                                                key={row.original.user_id}
                                                detail={row.original}
                                            />
                                        </TableCell>
                                    </TableRow>
                                )}
                            </Fragment>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={columns.length} className="h-24 text-center">
                                No results.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
            <div className="flex items-center justify-end space-x-2 py-4">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                >
                    Previous
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                >
                    Next
                </Button>
            </div>
        </div>
    )
}