"use client"
import { createColumnHelper } from "@tanstack/react-table"
import { type DataTableFeatures } from "./data-table-features"
import type { UserDetails } from "@/services/user"

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, UserDetails>()

export const columns = columnHelper.columns([
    columnHelper.accessor("given_name", {
        header: "Given Name",
        size: 100,
        minSize: 100,
        maxSize: 100,
    }),
    columnHelper.accessor("family_name", {
        header: "Family Name",
        size: 100,
        minSize: 100,
        maxSize: 100,
    }),
    columnHelper.accessor("display_name", {
        header: "Display Name",
    }),
])