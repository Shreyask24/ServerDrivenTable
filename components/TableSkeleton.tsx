import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";

export function TableSkeleton({
    columnsCount,
    rowsCount = 12,
}: {
    columnsCount: number;
    rowsCount?: number;
}) {
    return (
        <div className="rounded-xl border bg-background shadow-sm overflow-hidden">
            <Table>
                <TableHeader className="bg-muted/50">
                    <TableRow>
                        {Array.from({ length: columnsCount }).map((_, i) => (
                            <TableHead key={i}>
                                <Skeleton className="h-4 w-24" />
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {Array.from({ length: rowsCount }).map((_, rowIdx) => (
                        <TableRow key={rowIdx}>
                            {Array.from({ length: columnsCount }).map((_, colIdx) => (
                                <TableCell key={colIdx}>
                                    <Skeleton className="h-4 w-full" />
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
