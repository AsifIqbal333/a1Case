import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { getNestedError } from '@/lib/utils';
import { type BreadcrumbItem } from '@/types';
import { Brand, Color, Design, Product } from '@/types/database';
import { Head, useForm } from '@inertiajs/react';
import { Info, Trash2 } from 'lucide-react';
import { FormEventHandler } from 'react';

type ProductColor = {
    id: number | null;
    colorId: number;
    sku: string;
    stock: number;
    price: number;
    active: boolean;
};

type ProductForm = {
    brandId: number | string;
    modelId: number | string;
    designId: number | string;
    colorIds: number[];
    colors: ProductColor[];
    description: string;
};

interface PageProps {
    product?: Product;
    brands: Brand[];
    designs: Design[];
    colors: Color[];
}

export default function UpsertProduct({ product, brands, designs, colors }: PageProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Products',
            href: route('admin.products.index'),
        },
        {
            title: product ? 'Update' : 'Create',
            href: route('admin.products.create'),
        },
    ];

    const { data, setData, post, patch, errors, processing } = useForm<Required<ProductForm>>({
        brandId: product ? String(product.brandId) : '',
        modelId: product ? String(product.modelId) : '',
        designId: product ? String(product.designId) : '',
        colorIds: product ? product.colors.map((item) => Number(item.colorId)) : [],
        colors: product ? product.colors : [],
        description: product ? product.description : '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (product) {
            patch(route('admin.products.update', product.id), {
                preserveScroll: true,
            });
        } else {
            post(route('admin.products.store'), {
                preserveScroll: true,
            });
        }
    };

    const updateColorVarient = (index: number, field: keyof ProductColor, value: string | number | boolean) => {
        const updatedColors = data.colors.map((color, i) => {
            if (i === index) {
                const updatedColor = { ...color, [field]: value };

                return updatedColor;
            }
            return color;
        });
        setData('colors', updatedColors);
    };

    const deleteColorVarient = (colorId: number) => {
        setData(
            'colorIds',
            data.colorIds.filter((i) => i != colorId),
        );
        setData(
            'colors',
            data.colors.filter((i) => i.colorId != colorId),
        );
    };

    const title = `${product ? 'Update' : 'Add'} Product`;
    const brand = brands.find((item) => item.id == data.brandId);
    const models = brand ? brand.models : [];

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
                                    {product ? 'Update' : 'Save'}
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Select Brand Field */}
                            <div className="grid w-full gap-2">
                                <Label htmlFor="brand">Brand</Label>
                                <Select value={data.brandId as string} onValueChange={(value) => setData('brandId', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select brand" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {brands.map((item) => (
                                            <SelectItem key={item.id} value={String(item.id)}>
                                                {item.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError className="mt-2" message={errors.brandId} />
                            </div>

                            {/* Select Brand Model Field */}
                            <div className="grid w-full gap-2">
                                <Label htmlFor="model">Brand Model</Label>
                                <Select value={data.modelId as string} onValueChange={(value) => setData('modelId', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select brand model" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {models.map((item) => (
                                            <SelectItem key={item.id} value={String(item.id)}>
                                                {item.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError className="mt-2" message={errors.modelId} />
                            </div>

                            {/* Select Design Field */}
                            <div className="grid w-full gap-2">
                                <Label htmlFor="design">Design</Label>
                                <Select value={data.designId as string} onValueChange={(value) => setData('designId', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select design" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {designs.map((item) => (
                                            <SelectItem key={item.id} value={String(item.id)}>
                                                {item.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError className="mt-2" message={errors.designId} />
                            </div>

                            {/* Select Color Varients Field */}
                            <div className="grid w-full gap-3">
                                <Label htmlFor="color">Color Varients</Label>
                                <div className="flex flex-wrap items-center gap-5">
                                    {colors.map((item) => (
                                        <div key={item.id} className="flex items-center gap-3">
                                            <Checkbox
                                                id={`color-${item.id}`}
                                                checked={data.colorIds.includes(item.id)}
                                                value={item.id}
                                                onCheckedChange={(checked) => {
                                                    if (checked) {
                                                        setData('colorIds', [...data.colorIds, item.id]);
                                                        setData('colors', [
                                                            ...data.colors,
                                                            {
                                                                id: null,
                                                                colorId: item.id,
                                                                sku: '',
                                                                stock: 0,
                                                                price: 0,
                                                                active: true,
                                                            },
                                                        ]);
                                                    } else {
                                                        deleteColorVarient(item.id);
                                                    }
                                                }}
                                            />
                                            <Label htmlFor={`color-${item.id}`}>{item.name}</Label>
                                        </div>
                                    ))}
                                </div>

                                <InputError className="mt-2" message={errors.colors} />
                            </div>

                            {/* <hr /> */}
                            {data.colors.map((color, index) => {
                                const colorItem = colors.find((i) => i.id == color.colorId) as Color;
                                return (
                                    <Card key={color.colorId} className="border-2 p-4">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-lg font-semibold">{colorItem.name}</h3>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => deleteColorVarient(color.colorId)}
                                                className="text-red-600 hover:text-red-700"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>

                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            {/* SKU Field */}
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <Label htmlFor={`sku-${index}`}>SKU *</Label>
                                                    <Tooltip>
                                                        <TooltipTrigger>
                                                            <Info size={16} className="text-blue-500" />
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>Unique product sku for this color varient for inventory tracking, fulfillment etc.</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </div>
                                                <Input
                                                    id={`sku-${index}`}
                                                    value={color.sku}
                                                    onChange={(e) => updateColorVarient(index, 'sku', e.target.value)}
                                                    placeholder="Enter unique sku for this specific color varient"
                                                    required
                                                />
                                                <InputError className="mt-2" message={getNestedError(errors, 'colors', index, 'sku')} />
                                            </div>

                                            {/* Price Field */}
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <Label htmlFor={`price-${index}`}>Price *</Label>
                                                    <Tooltip>
                                                        <TooltipTrigger>
                                                            <Info size={16} className="text-blue-500" />
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>Price of product for this color varient in dollars.</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </div>

                                                <Input
                                                    id={`price-${index}`}
                                                    value={color.price}
                                                    onChange={(e) => updateColorVarient(index, 'price', e.target.value)}
                                                    placeholder="Enter price for this specific color varient"
                                                    required
                                                />
                                                <InputError className="mt-2" message={getNestedError(errors, 'colors', index, 'price')} />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            {/* Stock Availability Field */}
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <Label htmlFor={`stock-${index}`}>Stock Availability *</Label>
                                                    <Tooltip>
                                                        <TooltipTrigger>
                                                            <Info size={16} className="text-blue-500" />
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>Stock availability of product for this color varient</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </div>

                                                <Input
                                                    id={`stock-${index}`}
                                                    type="number"
                                                    value={color.stock}
                                                    onChange={(e) => updateColorVarient(index, 'stock', e.target.value)}
                                                    placeholder="Enter stock value for this specific color varient"
                                                    min={0}
                                                    required
                                                />
                                                <InputError className="mt-2" message={getNestedError(errors, 'colors', index, 'stock')} />
                                            </div>

                                            {/* Active Field */}
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <Label htmlFor={`active-${index}`}>Active</Label>
                                                    <Tooltip>
                                                        <TooltipTrigger>
                                                            <Info size={16} className="text-blue-500" />
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>When active it will show to customers to select this color varient.</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </div>
                                                <Select
                                                    value={color.active ? 'active' : 'disable'}
                                                    onValueChange={(value) => updateColorVarient(index, 'active', value === 'active')}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select status" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="active">Active</SelectItem>
                                                        <SelectItem value="disable">Disable</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <InputError className="mt-2" message={getNestedError(errors, 'colors', index, 'active')} />
                                            </div>
                                        </div>
                                    </Card>
                                );
                            })}
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
