import FileUploader from '@/components/file-uploader';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { SharedData, type BreadcrumbItem } from '@/types';
import { Design } from '@/types/database';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Info, Plus, Trash2 } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

type Feature = {
    id: number | null;
    name: string;
    type: 'scale' | 'boolean';
    leftLabel: string;
    rightLabel: string;
    value: string;
    booleanValue: boolean;
};

type DesignForm = {
    name: string;
    images: File[];
    oldImages: string[];
    features: Feature[];
};

interface PageProps extends SharedData {
    design?: Design & {
        features: Feature[];
    };
}

export default function UpsertDesign() {
    const { design } = usePage<PageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Case Designs',
            href: route('admin.designs.index'),
        },
        {
            title: design ? 'Update' : 'Create',
            href: route('admin.designs.create'),
        },
    ];

    const { data, setData, post, errors, processing } = useForm<Required<DesignForm>>({
        name: design ? design.name : '',
        images: [] as File[],
        oldImages: design ? design.images : [],
        features: design ? design.features : [],
    });

    const newFeature: Feature = {
        id: null,
        name: '',
        type: 'scale',
        leftLabel: '',
        rightLabel: '',
        value: '',
        booleanValue: false,
    };
    const [features, setFeatures] = useState<Feature[]>(() => {
        if (design) {
            return data.features;
        } else {
            return [newFeature];
        }
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (design) {
            post(route('admin.designs.update', design.id), {
                preserveScroll: true,
                forceFormData: true,
            });
        } else {
            post(route('admin.designs.store'), {
                preserveScroll: true,
                forceFormData: true,
            });
        }
    };

    // Handle image changes
    const handleImagesChange = (files: File[], oldFiles: string[]) => {
        setData('images', files);
        setData('oldImages', oldFiles);
    };

    const addFeature = () => {
        const newFeature: Feature = {
            id: null,
            name: '',
            type: 'scale',
            leftLabel: '',
            rightLabel: '',
            value: '',
            booleanValue: false,
        };
        setFeatures([...features, newFeature]);
    };

    const deleteFeature = (index: number) => {
        if (features.length > 1) {
            const updatedFeatures = features.filter((_, i) => i !== index);
            setFeatures(updatedFeatures);
            setData('features', updatedFeatures);
        }
    };

    const updateFeature = (index: number, field: keyof Feature, value: string | boolean | 'scale' | 'boolean') => {
        const updatedFeatures = features.map((feature, i) => {
            if (i === index) {
                const updatedFeature = { ...feature, [field]: value };

                // Reset fields when type changes
                if (field === 'type') {
                    if (value === 'boolean') {
                        updatedFeature.leftLabel = '';
                        updatedFeature.rightLabel = '';
                        updatedFeature.value = '';
                    } else {
                        updatedFeature.booleanValue = false;
                    }
                }

                return updatedFeature;
            }
            return feature;
        });
        setFeatures(updatedFeatures);
        setData('features', updatedFeatures);
    };

    const title = `${design ? 'Update' : 'Add'} Case Design`;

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
                                    {design ? 'Update' : 'Save'}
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
                                    placeholder="Case Design Name"
                                />

                                <InputError className="mt-2" message={errors.name} />
                            </div>
                            <div className="grid w-full gap-2">
                                <Label htmlFor="designImages">Design Images</Label>
                                <FileUploader
                                    name="images"
                                    onChange={handleImagesChange}
                                    error={undefined}
                                    initialPreview={data.oldImages}
                                    multiple={true}
                                />

                                <InputError className="mt-2" message={errors.images} />
                            </div>
                            <hr />
                            {/* feature lists */}
                            <h3 className="tetx-lg font-medium capitalize">Features List</h3>
                            {features.map((feature, index) => (
                                <Card key={index} className="border-2 p-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-semibold">Feature {index + 1}</h3>
                                        {features.length > 1 && (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => deleteFeature(index)}
                                                className="text-red-600 hover:text-red-700"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        {/* Name Field */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <Label htmlFor={`name-${index}`}>Name *</Label>
                                                <Tooltip>
                                                    <TooltipTrigger>
                                                        <Info size={16} className="text-blue-500" />
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>e.g., Innovation, Sound Canal, Button Feel etc.</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </div>
                                            <Input
                                                id={`name-${index}`}
                                                value={feature.name}
                                                onChange={(e) => updateFeature(index, 'name', e.target.value)}
                                                placeholder="Enter feature name"
                                                required
                                            />
                                            {/* <InputError className="mt-2" message={errors.features?.[index]?.name?.[0]} /> */}
                                        </div>

                                        {/* Type Field */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <Label htmlFor={`type-${index}`}>Type *</Label>
                                                <Tooltip>
                                                    <TooltipTrigger>
                                                        <Info size={16} className="text-blue-500" />
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>Type of the feature: scale for range values, boolean for tick/cross options.</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </div>

                                            <Select
                                                value={feature.type}
                                                onValueChange={(value: 'scale' | 'boolean') => updateFeature(index, 'type', value)}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="scale">Scale</SelectItem>
                                                    <SelectItem value="boolean">Boolean</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        {/* Scale Type Fields */}
                                        {feature.type === 'scale' && (
                                            <>
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <Label htmlFor={`leftLabel-${index}`}>Left Label *</Label>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <Info size={16} className="text-blue-500" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>
                                                                    Left-end label of the scale (e.g., Conventional). Leave empty for boolean
                                                                    features.
                                                                </p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </div>
                                                    <Input
                                                        id={`leftLabel-${index}`}
                                                        value={feature.leftLabel}
                                                        onChange={(e) => updateFeature(index, 'leftLabel', e.target.value)}
                                                        placeholder="Enter left label"
                                                    />
                                                </div>

                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <Label htmlFor={`rightLabel-${index}`}>Right Label *</Label>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <Info size={16} className="text-blue-500" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>
                                                                    Right-end label of the scale (e.g., Advanced). Leave empty for boolean features.
                                                                </p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </div>
                                                    <Input
                                                        id={`rightLabel-${index}`}
                                                        value={feature.rightLabel}
                                                        onChange={(e) => updateFeature(index, 'rightLabel', e.target.value)}
                                                        placeholder="Enter right label"
                                                    />
                                                </div>

                                                <div className="space-y-2 md:col-span-2">
                                                    <div className="flex items-center gap-2">
                                                        <Label htmlFor={`value-${index}`}>Value *</Label>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <Info size={16} className="text-blue-500" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>
                                                                    Numeric value on a scale (1–7) if the feature is a scale type. Leave null for
                                                                    boolean features.
                                                                </p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </div>
                                                    <Input
                                                        id={`value-${index}`}
                                                        type="number"
                                                        value={feature.value}
                                                        onChange={(e) => updateFeature(index, 'value', e.target.value)}
                                                        placeholder="Enter scale value"
                                                        min={1}
                                                        max={7}
                                                        required
                                                    />
                                                </div>
                                            </>
                                        )}

                                        {/* Boolean Type Fields */}
                                        {feature.type === 'boolean' && (
                                            <div className="space-y-2 md:col-span-2">
                                                <div className="flex items-center space-x-2">
                                                    <Checkbox
                                                        id={`booleanValue-${index}`}
                                                        checked={feature.booleanValue}
                                                        onCheckedChange={(checked: boolean) => updateFeature(index, 'booleanValue', checked)}
                                                    />
                                                    <div className="flex items-center gap-2">
                                                        <Label
                                                            htmlFor={`booleanValue-${index}`}
                                                            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                        >
                                                            Boolean Value
                                                        </Label>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <Info size={16} className="text-blue-500" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>
                                                                    true or false value if the feature is a boolean type. Leave null for scale
                                                                    features.
                                                                </p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-600">Current value: {feature.booleanValue ? 'true' : 'false'}</p>
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            ))}

                            {/* Add Feature Button */}
                            <div className="flex justify-center">
                                <Button type="button" variant="outline" onClick={addFeature} className="flex items-center gap-2">
                                    <Plus className="h-4 w-4" />
                                    Add New Feature
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
