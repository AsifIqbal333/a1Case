import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { SharedData, type BreadcrumbItem } from '@/types';
import { Color } from '@/types/database';
import { Head, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler } from 'react';

type ColorForm = {
    name: string;
    code: string;
};

interface PageProps extends SharedData {
    color?: Color;
}

export default function UpsertColor() {
    const { color } = usePage<PageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Case Colors',
            href: route('admin.colors.index'),
        },
        {
            title: color ? 'Update' : 'Create',
            href: route('admin.colors.create'),
        },
    ];

    const { data, setData, post, patch, errors, processing } = useForm<Required<ColorForm>>({
        name: color ? color.name : '',
        code: color ? color.code : '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (color) {
            patch(route('admin.colors.update', color.id), {
                preserveScroll: true,
            });
        } else {
            post(route('admin.colors.store'), {
                preserveScroll: true,
            });
        }
    };
    const title = `${color ? 'Update' : 'Add'} Case Color`;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="capitalize">{title}</CardTitle>
                                <Button type="submit" disabled={processing}>
                                    {color ? 'Update' : 'Save'}
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid w-full gap-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    className="mt-1 block w-full"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                    placeholder="Case Color Name"
                                />

                                <InputError className="mt-2" message={errors.name} />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="code">Shade Color</Label>
                                <Input
                                    id="code"
                                    type="color"
                                    className="mt-1 block w-full"
                                    value={data.code}
                                    onChange={(e) => setData('code', e.target.value)}
                                    required
                                    placeholder="Brand Code"
                                />

                                <InputError className="mt-2" message={errors.code} />
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
