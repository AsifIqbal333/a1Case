import { Button } from '@/components/ui/button';
import WebLayout from '@/layouts/web-layout';
import { Brand } from '@/types/database';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

// function getBrandFromQuery() {
//     if (typeof window === 'undefined') return 'Apple';
//     const params = new URLSearchParams(window.location.search);
//     return params.get('brand') || 'Apple';
// }

export default function SelectModelPage({ brand }: { brand: Brand }) {
    const params = new URLSearchParams(window.location.search);
    const tag = params.get('tag') || '';

    return (
        <WebLayout>
            <Head title="Select Model" />
            <section className="mx-auto w-full max-w-lg py-10">
                <h2 className="font-fira mb-8 text-center text-3xl font-medium text-gray-800 md:text-4xl">Select Your Phone Model</h2>
                {/* flex flex-wrap items-center */}
                <div className="mb-8 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                    {brand.models.map((model) => (
                        <Link
                            key={model.id}
                            href={route('models.index', {
                                brand: brand.slug,
                                model: model.slug,
                                ...(tag && {
                                    _query: {
                                        tag: tag,
                                    },
                                }),
                            })}
                        >
                            <Button variant={'secondary'} className="w-full">
                                {model.name}
                            </Button>
                        </Link>
                    ))}
                </div>
                <Link href={route('brands.index')} className="flex items-center justify-center">
                    <Button variant={'theme-blue'}>
                        <ArrowLeft size={16} /> Back to Brands
                    </Button>
                </Link>
            </section>
        </WebLayout>
    );
}
