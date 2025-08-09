import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { Design } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, MoreHorizontal, Pencil } from 'lucide-react';

function handleDelete(id: number) {
    if (confirm('Are you sure to delete?')) {
        router.delete(route('admin.designs.destroy', id), {
            preserveScroll: true,
            onSuccess: () => {},
        });
    }
}

function handleChangeStatus(id: number) {
    router.post(route('admin.designs.status', id), {
        preserveScroll: true,
    });
}

export const columns: ColumnDef<Design>[] = [
    {
        accessorKey: 'name',
        header: 'Name',
    },
    {
        accessorKey: 'active',
        header: 'Status',
        cell: ({ row }) => {
            return <Switch checked={row.original.active} onCheckedChange={() => handleChangeStatus(row.original.id)} />;
        },
    },
    {
        id: 'actions',
        header: 'Actions',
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
                        <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-blue-500">
                            <Link
                                href={route('admin.designs.edit', row.original.id)}
                                className="flex w-full cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
                            >
                                <Pencil size={16} className="text-blue-500" />
                                <span>Edit</span>
                            </Link>
                        </DropdownMenuItem>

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
