import FileUploader from '@/components/file-uploader';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Info } from 'lucide-react';
import { FormEventHandler } from 'react';

const title = `Technology Videos`;
const breadcrumbs: BreadcrumbItem[] = [
    {
        title: title,
        href: route('admin.designs.index'),
    },
];
type PageForm = {
    videos: File[];
    oldVideos: string[];
};

interface PageProps {
    videos?: string[];
}

export default function UpsertDesign({ videos }: PageProps) {
    const { data, setData, post, errors, processing } = useForm<Required<PageForm>>({
        videos: [] as File[],
        oldVideos: videos ?? [],
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('admin.technologies.upsert'), {
            preserveScroll: true,
            forceFormData: true,
            onSuccess: () => {
                window.location.reload();
            },
        });
    };

    // Handle image changes
    const handleImagesChange = (files: File[], oldFiles: string[]) => {
        setData('videos', files);
        setData('oldVideos', oldFiles);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <CardTitle className="capitalize">{title}</CardTitle>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>These videos will be shown on homepage inside technology section.</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>
                                <Button type="submit" disabled={processing}>
                                    Save
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid w-full gap-2">
                                <FileUploader
                                    name="images"
                                    onChange={handleImagesChange}
                                    error={undefined}
                                    initialPreview={data.oldVideos}
                                    multiple={true}
                                    allowedTypes="video"
                                />

                                <InputError className="mt-2" message={errors.videos} />
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
