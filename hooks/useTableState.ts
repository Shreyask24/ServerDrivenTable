import { useRouter, useSearchParams } from "next/navigation";

type Filters = Record<string, string | number | undefined>;

export default function useTableState() {
  const params = useSearchParams();
  const router = useRouter();

  const page = Number(params.get("page") ?? 1);
  const limit = Number(params.get("limit") ?? 10);
  const search = params.get("search") ?? "";
  const sortBy = params.get("sortBy") ?? "";
  const sortOrder = params.get("sortOrder") ?? "asc";

  const filters: Filters = Object.fromEntries(params.entries());

  function setFilters(updates: Filters) {
    const newParams = new URLSearchParams(params.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || value === "") {
        newParams.delete(key);
      } else {
        newParams.set(key, String(value));
      }
    });

    router.push(`?${newParams.toString()}`);
  }

  function updateParams(updates: Record<string, string | number>) {
    const newParams = new URLSearchParams(params.toString());

    Object.entries(updates).forEach(([key, value]) => {
      newParams.set(key, String(value));
    });

    router.push(`?${newParams.toString()}`);
  }

  return {
    page,
    limit,
    search,
    sortBy,
    sortOrder,
    filters,
    setFilters,

    setPage: (v: number) => updateParams({ page: v }),

    setLimit: (v: number) => updateParams({ limit: v, page: 1 }),

    setSearch: (v: string) => updateParams({ search: v, page: 1 }),

    setSort: (by: string, order: string) =>
      updateParams({ sortBy: by, sortOrder: order, page: 1 }),
  };
}
