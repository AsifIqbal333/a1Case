import ErrorList from '@/components/error-list';
import FileUploader from '@/components/file-uploader';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { SharedData, type BreadcrumbItem } from '@/types';
import { Brand } from '@/types/database';
import { Head, useForm, usePage } from '@inertiajs/react';
import { CirclePlus, CircleX } from 'lucide-react';
import { FormEventHandler } from 'react';

type BrandForm = {
    name: string;
    image: File | string;
    models: {
        id: number | null;
        name: string;
        active: boolean;
    }[];
};

interface PageProps extends SharedData {
    brand?: Brand;
}

export default function UpsertBrand() {
    const { brand } = usePage<PageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Brands',
            href: route('admin.brands.index'),
        },
        {
            title: brand ? 'Update' : 'Create',
            href: route('admin.brands.create'),
        },
    ];

    const { data, setData, post, errors, processing } = useForm<Required<BrandForm>>({
        name: brand ? brand.name : '',
        image: '',
        models: brand ? brand.models : [],
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (brand) {
            post(route('admin.brands.update', brand.id), {
                preserveScroll: true,
                forceFormData: true,
                // onSuccess: () => router.get(route('admin.brands.index')),
            });
        } else {
            post(route('admin.brands.store'), {
                preserveScroll: true,
                forceFormData: true,
                // onSuccess: () => router.get(route('admin.brands.index')),
            });
        }
    };
    const title = `${brand ? 'Update' : 'Add'} Brand`;

    // Handle image changes
    const handleImagesChange = (files: File[]) => {
        setData('image', files[0]);
    };

    // add new model
    const addModel = () => {
        const models = [...data.models, { id: null, name: '', active: true }];
        setData('models', models);
    };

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
                                    {brand ? 'Update' : 'Save'}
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
                                    placeholder="Brand Name"
                                />

                                <InputError className="mt-2" message={errors.name} />
                            </div>
                            <div className="grid w-full gap-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="models">Models</Label>
                                    <span title="Add Model" className="cursor-pointer" onClick={addModel}>
                                        <CirclePlus size={25} className="text-blue-500" />
                                    </span>
                                </div>
                                <InputError className="mt-2" message={errors.models} />
                                <div className="grid gap-3">
                                    {data.models.map((model, index) => (
                                        <div className="flex items-center gap-3" key={index}>
                                            <Input
                                                id="name"
                                                className="mt-1 block w-full"
                                                value={model.name}
                                                onChange={(e) =>
                                                    setData(
                                                        'models',
                                                        data.models.map((item, idx) => {
                                                            if (index === idx) {
                                                                return {
                                                                    ...item,
                                                                    name: e.target.value,
                                                                };
                                                            }
                                                            return item;
                                                        }),
                                                    )
                                                }
                                                required
                                                placeholder="Model Name"
                                            />
                                            <div className="flex items-center gap-3">
                                                <Checkbox
                                                    id={`active-${index}`}
                                                    checked={model.active}
                                                    onCheckedChange={(value: boolean) =>
                                                        setData(
                                                            'models',
                                                            data.models.map((item, idx) => {
                                                                if (index === idx) {
                                                                    return {
                                                                        ...item,
                                                                        active: value,
                                                                    };
                                                                }
                                                                return item;
                                                            }),
                                                        )
                                                    }
                                                />
                                                <Label htmlFor={`active-${index}`}>Active</Label>
                                            </div>
                                            <span
                                                title="Delete Model"
                                                className="cursor-pointer"
                                                onClick={() =>
                                                    setData(
                                                        'models',
                                                        data.models.filter((_, i) => i != index),
                                                    )
                                                }
                                            >
                                                <CircleX size={20} className="text-red-500" />
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <InputError className="mt-2" message={errors.name} />
                            </div>
                            <div className="grid w-full gap-2">
                                <Label htmlFor="brandImage">Brand Image</Label>
                                <FileUploader
                                    name="images"
                                    onChange={handleImagesChange}
                                    error={errors.image}
                                    initialPreview={brand ? [brand.image] : []}
                                    multiple={false}
                                />

                                <InputError className="mt-2" message={errors.image} />
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
