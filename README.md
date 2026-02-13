# ServerDataTable

Reusable **server-driven data table** for Next.js dashboards using React, TypeScript, TanStack Table, TanStack Query, and shadcn/ui.

## Features

- Server-side pagination, sorting, filtering  
- URL-synced state (page, limit, search, sort, filters)  
- Debounced search  
- Background refetch indicator  
- Error state
- Column visibility toggle  
- Export (only visible columns)  
- Custom filter UI via slot (pluggable filters)  

---

## Custom Filters (Slot Pattern)

Instead of hardcoding filters inside the table, inject filter UI via filtersSlot.
This keeps the table domain-agnostic and reusable.

## Example Filter Component
```
function ProductsFilters({ filters, setFilters }) {
  return (
    <Select
      value={filters.color ?? ""}
      onValueChange={(v) =>
        setFilters({ color: v === "all" ? undefined : v, page: 1 })
      }
    >
      <SelectTrigger className="w-40">
        <SelectValue placeholder="Color" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All colors</SelectItem>
        <SelectItem value="red">Red</SelectItem>
        <SelectItem value="blue">Blue</SelectItem>
      </SelectContent>
    </Select>
  );
}
```

## Injecting Filters into Table
```
<ServerDataTable
  ...
  filtersSlot={<ProductsFilters filters={filters} setFilters={setFilters} />}
/>
```


Why this pattern?

- Table doesn’t know about “role”, “status”, or “date range”
- Any screen can inject its own filters
- No table code changes when filters change

## States

- Initial load = Skeleton
- Background refetch = “Syncing…” indicator
- Error = Retry UI
