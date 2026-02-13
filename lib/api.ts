export async function fetchUsers({
  page,
  limit,
  search,
  sortBy,
  sortOrder,
  filters,
}: {
  page: number;
  limit: number;
  search: string;
  sortBy: string;
  sortOrder: string;
  filters?: Record<string, string | number | boolean | undefined>;
}) {
  const hasClientOps = !!filters?.role || !!sortBy; // extend when you add more filters

  // No filters & no custom sorting, use real server pagination
  if (!hasClientOps) {
    const baseUrl = search
      ? `https://dummyjson.com/users/search?q=${encodeURIComponent(search)}`
      : "https://dummyjson.com/users";

    const url = new URL(baseUrl);
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("skip", String((page - 1) * limit));

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error("Failed to fetch users");

    const data = await res.json();

    return {
      rows: data.users,
      total: data.total,
    };
  }

  // Filters or sorting applied, simulate server behavior
  const baseUrl = search
    ? `https://dummyjson.com/users/search?q=${encodeURIComponent(search)}&limit=100`
    : "https://dummyjson.com/users?limit=100";

  const res = await fetch(baseUrl);
  if (!res.ok) throw new Error("Failed to fetch users");

  const data = await res.json();
  let users = data.users as any[];

  if (filters?.role && filters.role !== "all" && filters.role !== "") {
    users = users.filter(
      (u) => u.role?.toLowerCase() === String(filters.role).toLowerCase(),
    );
  }

  const effectiveSortBy = sortBy || "id";
  const effectiveSortOrder = sortOrder || "asc";

  users = users.slice().sort((a, b) => {
    const av = a[effectiveSortBy];
    const bv = b[effectiveSortBy];

    if (av == null || bv == null) return 0;

    if (typeof av === "number" && typeof bv === "number") {
      return effectiveSortOrder === "asc" ? av - bv : bv - av;
    }

    return effectiveSortOrder === "asc"
      ? String(av).localeCompare(String(bv))
      : String(bv).localeCompare(String(av));
  });

  const total = users.length;
  const start = (page - 1) * limit;
  const rows = users.slice(start, start + limit);

  return {
    rows,
    total,
  };
}
