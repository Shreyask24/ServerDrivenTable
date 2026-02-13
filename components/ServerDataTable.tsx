"use client";

import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    useReactTable,
    VisibilityState,
} from "@tanstack/react-table";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import TablePagination from "./TablePagination";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { TableSkeleton } from "./TableSkeleton";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useDebouncedValue } from "@/hooks/useDebounce";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";

type Props<T> = {
    columns: ColumnDef<T>[];
    queryKey: any[];
    queryFn: () => Promise<{ rows: T[]; total: number }>;
    page: number;
    limit: number;
    search: string;
    sortBy: string;
    sortOrder: string;
    onSearchChange: (v: string) => void;
    onPageChange: (p: number) => void;
    onSortChange: (by: string, order: string) => void;
    filtersSlot?: React.ReactNode;
    filters: Record<string, string | number | undefined>;
    setFilters: (v: Record<string, string | number | undefined>) => void;
    onExport?: (visibleColumnIds: string[]) => Promise<void>;
};


export default function ServerDataTable<T>({
    columns,
    queryKey,
    queryFn,
    page,
    limit,
    search,
    sortOrder,
    sortBy,
    onSortChange,
    onSearchChange,
    onPageChange,
    filters,
    setFilters,
    onExport
}: Props<T>) {
    const [localSearch, setLocalSearch] = useState(search);
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});


    const { data, isLoading, isFetching, refetch } = useQuery({
        queryKey,
        queryFn,
        placeholderData: (prev) => prev
    });

    const table = useReactTable({
        data: data?.rows ?? [],
        columns,
        getCoreRowModel: getCoreRowModel(),
        manualPagination: true,
        state: {
            columnVisibility,
        },
        onColumnVisibilityChange: setColumnVisibility,
    });

    const debouncedSearch = useDebouncedValue(localSearch, 100);

    useEffect(() => {
        if (debouncedSearch !== search) {
            onSearchChange(debouncedSearch);
        }
    }, [debouncedSearch, search, onSearchChange]);

    return (
        <div className="space-y-5">
            <div className="sticky top-0 z-10 rounded-xl border bg-background/80 p-3 shadow-sm backdrop-blur">
                <div className="flex flex-wrap items-center gap-3">
                    <Input
                        placeholder="Search users..."
                        value={localSearch}
                        onChange={(e) => setLocalSearch(e.target.value)}
                        className="max-w-sm bg-background"
                    />

                    <div className="h-6 w-px bg-border" />

                    <Select onValueChange={(v) => onSortChange(v === "all" ? "" : v, sortOrder)}>
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Default</SelectItem>
                            <SelectItem value="firstName">Name</SelectItem>
                            <SelectItem value="email">Email</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select
                        value={typeof filters.role === "string" ? filters.role : ""}
                        onValueChange={(v) => setFilters({ role: v === "all" ? undefined : v, page: 1 })}
                    >
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="Role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All roles</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="moderator">Moderator</SelectItem>
                            <SelectItem value="user">User</SelectItem>
                        </SelectContent>
                    </Select>

                    <div className="ml-auto flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => refetch()}>
                            Refresh
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">
                                    Columns
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                {table.getAllLeafColumns().filter((c) => c.getCanHide()).map((column) => (
                                    <DropdownMenuCheckboxItem
                                        key={column.id}
                                        checked={column.getIsVisible()}
                                        onCheckedChange={(v) => column.toggleVisibility(!!v)}
                                    >
                                        {typeof column.columnDef.header === "string"
                                            ? column.columnDef.header
                                            : column.id}
                                    </DropdownMenuCheckboxItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {onExport && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    const visibleColumnIds = table
                                        .getAllLeafColumns()
                                        .filter((c) => c.getIsVisible())
                                        .map((c) => c.id);

                                    onExport(visibleColumnIds);
                                }}
                            >
                                Export Excel
                            </Button>
                        )}


                    </div>
                </div>
            </div>




            {/* 
            {isFetching && (
                <div className="text-xs text-muted-foreground flex justify-center items-center">
                    Syncing latest data...
                </div>
            )} */}



            {/* Table */}
            <div className={cn(
                "rounded-xl border bg-background shadow-sm overflow-hidden",
                isFetching && "opacity-60"
            )}>

                {isLoading || isFetching ? (
                    <TableSkeleton columnsCount={columns.length} />
                ) : (
                    <Table>
                        <TableHeader className="bg-muted/50">
                            {table.getHeaderGroups().map((hg) => (
                                <TableRow key={hg.id}>
                                    {hg.headers.map((h) => (
                                        <TableHead
                                            key={h.id}
                                            className={cn(
                                                "font-semibold",
                                                h.column.getCanSort() && "cursor-pointer select-none"
                                            )}
                                            onClick={() => {
                                                if (!h.column.getCanSort()) return;

                                                const colId = h.column.id;

                                                // Determine next sort order
                                                const isSameColumn = sortBy === colId;
                                                const nextOrder =
                                                    !isSameColumn ? "asc" : sortOrder === "asc" ? "desc" : "asc";

                                                onSortChange(colId, nextOrder);
                                            }}
                                        >
                                            <div className="flex items-center gap-1">
                                                {flexRender(h.column.columnDef.header, h.getContext())}

                                                {h.column.getCanSort() && (
                                                    <span className="text-xs opacity-70">
                                                        {sortBy !== h.column.id && <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />}
                                                        {sortBy === h.column.id && sortOrder === "asc" && <ArrowUp className="h-3.5 w-3.5" />}
                                                        {sortBy === h.column.id && sortOrder === "desc" && <ArrowDown className="h-3.5 w-3.5" />}
                                                    </span>
                                                )}
                                            </div>
                                        </TableHead>

                                    ))}
                                </TableRow>
                            ))}
                        </TableHeader>

                        <TableBody>
                            {table.getRowModel().rows.length ? (
                                table.getRowModel().rows.map((row) => (
                                    <TableRow
                                        key={row.id}
                                        className="transition-colors hover:bg-muted/60 data-[state=selected]:bg-muted"
                                    >

                                        {row.getVisibleCells().map((cell) => (
                                            <TableCell key={cell.id} className="py-3">
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={table.getAllColumns().length}
                                        className="h-24 text-center text-muted-foreground"
                                    >
                                        <div className="flex flex-col items-center gap-2 py-12 text-center">
                                            <p className="text-sm font-medium">No results found</p>
                                            <p className="text-xs text-muted-foreground">
                                                Try adjusting your filters or search query.
                                            </p>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => {
                                                    onSearchChange("");
                                                    setFilters({});
                                                    onSortChange("", "asc");
                                                }}
                                            >
                                                Reset filters
                                            </Button>
                                        </div>

                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                )}
            </div>



            <TablePagination
                page={page}
                limit={limit}
                total={data?.total ?? 0}
                onPageChange={onPageChange}
            />
        </div>
    );
}
