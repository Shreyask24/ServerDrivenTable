"use client";

import { Button } from "@/components/ui/button";

type Props = {
    page: number;
    limit: number;
    total: number;
    onPageChange: (page: number) => void;
};

export default function TablePagination({
    page,
    limit,
    total,
    onPageChange,
}: Props) {
    const totalPages = Math.ceil(total / limit);

    return (
        <div className="mt-6 flex items-center justify-between rounded-lg border bg-background p-3 shadow-sm">
            <div className="text-sm text-muted-foreground">
                Page <span className="font-medium text-foreground">{page}</span> of{" "}
                <span className="font-medium text-foreground">{totalPages}</span>
            </div>

            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    disabled={page === 1}
                    onClick={() => onPageChange(page - 1)}
                    className="cursor-pointer"
                >
                    Prev
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                    disabled={page === totalPages}
                    onClick={() => onPageChange(page + 1)}
                    className="cursor-pointer"
                >
                    Next
                </Button>
            </div>
        </div>
    );
}
