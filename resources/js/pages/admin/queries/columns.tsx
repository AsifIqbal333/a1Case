import { Badge } from '@/components/ui/badge';
import { ConatactQuery } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, Eye } from 'lucide-react';

function handleDelete(id: number) {
    if (confirm('Are you sure to delete?')) {
        router.delete(route('admin.contact.destroy', id), {
            preserveScroll: true,
            onSuccess: () => {},
        });
    }
}

export const columns: ColumnDef<ConatactQuery>[] = [
    {
        accessorKey: 'name',
        header: 'Name',
    },
    {
        accessorKey: 'email',
        header: 'Email Address',
    },
    {
        accessorKey: 'subject',
        header: 'Subject',
    },
    {
        accessorKey: 'read_at',
        header: 'Read',
        cell: ({ row }) => {
            return <Badge variant={row.original.read_at ? 'outline' : 'destructive'}>{row.original.read_at ? 'Yes' : 'No'}</Badge>;
        },
    },
    {
        accessorKey: 'created_at',
        header: 'Date',
        cell: ({ row }) => {
            return <span>{row.original.created_at}</span>;
        },
    },
    {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => {
            return (
                <div className="flex items-center">
                    <Link
                        href={route('admin.contact.show', row.original.id)}
                        className="flex w-full cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
                    >
                        <Eye size={16} className="text-blue-500" />
                        <span>View</span>
                    </Link>
                    <span
                        className="flex w-full cursor-pointer items-center gap-2 text-red-500 focus:bg-transparent focus:text-red-500"
                        onClick={() => handleDelete(row.original.id)}
                    >
                        <CircleX size={16} className="text-red-500" />
                        <span>Delete</span>
                    </span>
                </div>
            );
        },
    },
];
