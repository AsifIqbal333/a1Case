import FeatureBoolean from '@/components/feature-boolean';
import FeatureScale from '@/components/feature-scale';
import MiniImageCarousel from '@/components/mini-image-carousel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import WebLayout from '@/layouts/web-layout';
import { Brand, BrandModel, Design, Product } from '@/types/database';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

interface PageProps {
    brand: Brand;
    model: BrandModel;
    products: Product[];
    designs: Design[];
}

export default function Products({ brand, model, products, designs }: PageProps) {
    const params = new URLSearchParams(window.location.search);
    const tag = params.get('tag') || '';

    const [selectedDesigns, setSelectedDesigns] = useState<number[]>(() => {
        if (!tag) return [];
        const design = designs.find((design) => design.slug === tag);

        return design ? [design.id] : [];
    });

    // Filter products by selected designs
    const filteredProducts = selectedDesigns.length ? products.filter((item) => selectedDesigns.includes(item.designId)) : products;

    function handleDesignChange(designId: number) {
        setSelectedDesigns((prev) => (prev.includes(designId) ? prev.filter((d) => d !== designId) : [...prev, designId]));
    }

    return (
        <WebLayout>
            <Head title={model.name} />
            <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 md:flex-row">
                {/* Sidebar filter */}
                <aside className="w-full md:w-48 md:flex-shrink-0">
                    {/* <div className="mb-4 text-xl font-bold">Filter</div> */}
                    <div className="mb-2 font-semibold">Designs</div>
                    <div className="flex flex-wrap gap-2 md:flex-col">
                        {designs.map((design) => (
                            <label key={design.id} className="flex items-center gap-2 text-gray-700">
                                <input
                                    type="checkbox"
                                    checked={selectedDesigns.includes(design.id)}
                                    onChange={() => handleDesignChange(design.id)}
                                    className="accent-gray-800"
                                />
                                {design.name}
                            </label>
                        ))}
                    </div>
                </aside>
                {/* Product cards */}
                <section className="grid flex-1 grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                    {filteredProducts.map((product) => (
                        <Card key={product.id} className="flex h-full flex-col justify-between rounded-2xl border-2 border-[#958585] bg-white">
                            <CardHeader className="items-center">
                                <MiniImageCarousel images={product.design.images.slice(0, 1)} />
                                <h4 className="text-base font-semibold">{`${model.name} ${product.design.name} Case`}</h4>
                            </CardHeader>
                            <CardContent className="flex flex-1 flex-col gap-2 px-2">
                                {/* show scale feature */}
                                {product.design.features
                                    .filter((feature) => feature.type === 'scale')
                                    .map((feature) => (
                                        <FeatureScale key={feature.id} feature={feature} />
                                    ))}

                                {/* show boolean features */}
                                <div className="features mx-auto mt-2 flex max-w-[400px] flex-col gap-1">
                                    {product.design.features
                                        .filter((feature) => feature.type === 'boolean')
                                        .map((feature) => (
                                            <FeatureBoolean key={feature.id} feature={feature} />
                                        ))}
                                </div>

                                <div className="mt-5 flex items-center justify-center">
                                    <Link
                                        href={route('models.show', {
                                            model: model.slug,
                                            design: product.design.slug,
                                        })}
                                    >
                                        <Button variant={'theme-blue'}>Details</Button>
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </section>
            </div>
        </WebLayout>
    );
}
