"use client";

import ServerDataTable from "@/components/ServerDataTable";
import useTableState from "@/hooks/useTableState";
import { fetchUsers } from "@/lib/api";
import { userColumns } from "./userColumns";
import { exportToExcel } from "@/lib/helper";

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
        filters={filters}
        setFilters={setFilters}
        onExport={handleExport}
        queryKey={["users", page, limit, search, sortBy, sortOrder, filters]}
        queryFn={() =>
          fetchUsers({
            page,
            limit,
            search,
            sortBy,
            sortOrder,
            filters,
          })
        }
      />
    </div>
  );
}
