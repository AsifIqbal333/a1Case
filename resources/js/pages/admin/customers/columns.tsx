'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { CUSTOMER } from '@/constants/role';
import { User } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, Eye, MoreHorizontal } from 'lucide-react';

function handleDelete(id: number) {
    if (confirm('Are you sure to delete the customer? All orders associcated with this customer will also be deleted.')) {
        router.delete(route('admin.customers.destroy', id), {
            preserveScroll: true,
            onSuccess: () => {},
        });
    }
}

function handleChangeStatus(id: number) {
    router.post(route('admin.customers.status', id), {
        preserveScroll: true,
    });
}

export const columns: ColumnDef<User>[] = [
    {
        accessorKey: 'id',
        header: 'S.No',
    },
    {
        accessorKey: 'name',
        header: 'Name',
    },
    {
        accessorKey: 'email',
        header: 'Email',
    },
    {
        accessorKey: 'phone',
        header: 'Phone',
        cell: ({ row }) => {
            return <span>{row.original.phone ?? '-'}</span>;
        },
    },
    {
        accessorKey: 'order',
        header: 'Orders',
        cell: ({ row }) => {
            return <span>{row.original.orders_count}</span>;
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            return <Switch checked={!row.original.blocked_at} onCheckedChange={() => handleChangeStatus(row.original.id)} />;
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {row.original.role_id == CUSTOMER && (
                            <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-blue-500">
                                <Link
                                    href={route('admin.customers.show', row.original.id)}
                                    className="flex cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
                                >
                                    <Eye size={16} className="text-blue-500" />
                                    <span>View</span>
                                </Link>
                            </DropdownMenuItem>
                        )}

                        <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-red-500">
                            <span
                                className="flex w-full cursor-pointer items-center gap-2 text-red-500 focus:bg-transparent focus:text-red-500"
                                onClick={() => handleDelete(row.original.id)}
                            >
                                <CircleX size={16} className="text-red-500" />
                                <span>Delete</span>
                            </span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
