"use client";

import ServerDataTable from "@/components/ServerDataTable";
import useTableState from "@/hooks/useTableState";
import { fetchUsers } from "@/lib/api";
import { exportToExcel } from "@/lib/helper";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { userColumns } from "@/app/userColumns";


function ProductsFilters({
    filters,
    setFilters,
}: {
    filters: Record<string, string | number | undefined>;
    setFilters: (v: Record<string, string | number | undefined>) => void;
}) {
    return (
        <Select
            value={typeof filters.role === "string" ? filters.role : ""}
            onValueChange={(v) =>
                setFilters({ role: v === "all" ? undefined : v, page: 1 })
            }
        >
            <SelectTrigger className="w-40">
                <SelectValue placeholder="Role" />
            </SelectTrigger>

            <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="user">User</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="moderator">Moderator</SelectItem>
            </SelectContent>
        </Select>
    );
}



export default function UsersPage() {
    const {
        page,
        limit,
        search,
        sortBy,
        sortOrder,
        setPage,
        setSearch,
        setSort,
        filters,
        setFilters
    } = useTableState();

    async function handleExport(visibleColumnIds: string[]) {
        const { rows } = await fetchUsers({
            page: 1,
            limit: 1000,
            search,
            sortBy,
            sortOrder,
            filters,
        });

        const filteredRows = rows.map((row: any) =>
            Object.fromEntries(
                visibleColumnIds.map((key) => [key, row[key]])
            )
        );

        exportToExcel(filteredRows, "users.xlsx");
    }

    function handleReset() {
        setSearch("");
        setFilters({});
        setSort("", "asc");
        setPage(1);
    }


    return (
        <div className="p-6 px-5 md:px-10">
            <ServerDataTable
                columns={userColumns}
                page={page}
                limit={limit}
                search={search}
                sortBy={sortBy}
                sortOrder={sortOrder}
                onSearchChange={setSearch}
                onPageChange={setPage}
                onSortChange={setSort}
                filtersSlot={
                    <ProductsFilters filters={filters} setFilters={setFilters} />
                }
                onExport={handleExport}
                onReset={handleReset}
                queryKey={["users", page, limit, search, sortBy, sortOrder, filters]}
                queryFn={() =>
                    fetchUsers({ page, limit, search, sortBy, sortOrder, filters })
                }
            />

        </div>
    );
}
