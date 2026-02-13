import { ColumnDef } from "@tanstack/react-table";

export type User = {
    id: number;
    firstName: string;
    email: string;
    eyeColor: string;
    role: string;
};

export const userColumns: ColumnDef<User>[] = [
    {
        accessorKey: "id",
        header: "Id",
        enableSorting: true,
    },
    {
        accessorKey: "firstName",
        header: "Name",
        enableSorting: true,
    },
    {
        accessorKey: "email",
        header: "Email",
        enableSorting: true,
    },
    {
        accessorKey: "eyeColor",
        header: "Eye Color",
        enableSorting: true,
    },
    {
        accessorKey: "role",
        header: "Role",
        enableSorting: true,
    },
];
