import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { ColorPage, type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { columns } from './columns';

const title = 'Case Colors';
const breadcrumbs: BreadcrumbItem[] = [
    {
        title: title,
        href: route('admin.colors.index'),
    },
];
export default function Colors() {
    const { colors } = usePage<ColorPage>().props;
    const [search, setSearch] = useState('');

    // Filter data based on the search query
    const filteredData = useMemo(
        () => colors.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(search.toLowerCase()))),
        [search, colors],
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="capitalize">{title}</CardTitle>
                            <Link href={route('admin.colors.create')}>
                                <Button>Add New</Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Input
                            type="search"
                            placeholder="Search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="my-3 w-full"
                        />
                        <DataTable columns={columns} data={filteredData} className="rounded-none border-0" tableHeadClassName="bg-muted/50" />
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
