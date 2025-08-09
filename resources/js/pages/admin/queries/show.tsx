import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { ConatactQuery } from '@/types/database';
import { Head } from '@inertiajs/react';
import { ChevronRight, Download } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Contact Queries',
        href: route('admin.contact.index'),
    },
    {
        title: 'Contact Query Detail',
        href: route('admin.contact.index'),
    },
];

export default function QueryInfo({ query }: { query: ConatactQuery }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Contact Query Detail" />

            {/* Basic Info */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card>
                    <CardContent>
                        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                            <div>
                                <h5 className="mb-2 text-lg font-semibold">Basic Information</h5>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2">
                                        <ChevronRight className="text-primary mt-1 h-4 w-4" />
                                        <div>
                                            <span className="font-semibold">Name:</span> <span>{query.name}</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <ChevronRight className="text-primary mt-1 h-4 w-4" />
                                        <div>
                                            <span className="font-semibold">Email Address:</span> <span>{query.email}</span>
                                        </div>
                                    </li>

                                    <li className="flex items-start gap-2">
                                        <ChevronRight className="text-primary mt-1 h-4 w-4" />
                                        <div>
                                            <span className="font-semibold">Subject:</span> <span>{query.subject}</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <ChevronRight className="text-primary mt-1 h-4 w-4" />
                                        <div>
                                            <span className="font-semibold">Date:</span> <span>{new Date(query.created_at).toLocaleString()}</span>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Message Section */}
                        <div>
                            <h5 className="mb-2 text-lg font-semibold">Message</h5>
                            <div className="text-gray-700">{query.message}</div>
                        </div>

                        {/* Message Files */}
                        <div className="mt-5">
                            <h5 className="mb-2 text-lg font-semibold">Files</h5>
                            <div className="flex flex-wrap items-center gap-4">
                                {query.files.map((item) => {
                                    const isImage = item.file_type === 'image';
                                    const isVideo = item.file_type === 'video' && item.mime_type.includes('video/');

                                    if (isImage) {
                                        return (
                                            <img key={item.id} src={item.file_path} alt="File preview" className="h-40 w-40 rounded object-contain" />
                                        );
                                    } else if (isVideo) {
                                        return (
                                            <video
                                                key={item.id}
                                                src={item.file_path}
                                                className="h-40 w-40 rounded object-contain"
                                                controls={true}
                                                muted
                                            />
                                        );
                                    } else {
                                        return (
                                            <div key={item.id} className="flex h-40 w-40 items-center justify-center rounded bg-gray-50">
                                                <a href={item.file_path} download={item.original_name || 'File'} className="text-center">
                                                    <Download className="mx-auto mb-2 h-8 w-8 text-gray-400" />
                                                    <p className="max-w-full truncate px-2 text-xs text-gray-500">{item.original_name || 'File'}</p>
                                                </a>
                                            </div>
                                        );
                                    }
                                })}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
