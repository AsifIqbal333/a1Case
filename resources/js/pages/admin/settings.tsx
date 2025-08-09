import ErrorList from '@/components/error-list';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

type SettingForm = {
    return_window: number;
    grace_period: number;
};

interface Settings {
    return_window?: number;
    grace_period?: number;
}

export default function Settings({ settings }: { settings: Settings }) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Settings',
            href: route('admin.settings.index'),
        },
    ];

    const { data, setData, post, errors, processing } = useForm<Required<SettingForm>>({
        return_window: settings?.return_window ?? 0,
        grace_period: settings?.grace_period ?? 0,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('admin.settings.store'), {
            preserveScroll: true,
            // onSuccess: () => router.get(route('admin.brands.index')),
        });
    };
    const title = `Settings`;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <ErrorList errors={errors} />
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="capitalize">{title}</CardTitle>
                                <Button type="submit" disabled={processing}>
                                    Update
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid w-full gap-2">
                                <Label htmlFor="returnWindow">Return Window (Days)</Label>
                                <Input
                                    id="returnWindow"
                                    className="mt-1 block w-full"
                                    value={data.return_window}
                                    onChange={(e) => setData('return_window', Number(e.target.value))}
                                    required
                                    placeholder="Brand Name"
                                />

                                <InputError className="mt-2" message={errors.return_window} />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="gracePeriod">Grace Period (Days)</Label>
                                <Input
                                    id="gracePeriod"
                                    className="mt-1 block w-full"
                                    value={data.grace_period}
                                    onChange={(e) => setData('grace_period', Number(e.target.value))}
                                    required
                                    placeholder="Brand Name"
                                />

                                <InputError className="mt-2" message={errors.grace_period} />
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
