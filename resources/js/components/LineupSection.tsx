import { Design } from '@/types/database';
import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import FeatureBoolean from './feature-boolean';
import FeatureScale from './feature-scale';
import MiniImageCarousel from './mini-image-carousel';
import { Card, CardContent, CardHeader } from './ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

// Main LineupSection
export default function LineupSection({ designs }: { designs: Design[] }) {
    return (
        <section className="flex w-full flex-col items-center bg-[#FDFDFC] pt-12 pb-6">
            <h2 className="font-fira mb-2 text-center text-4xl font-bold text-gray-800">Our Lineup</h2>
            <div className="mb-8 h-1 w-24 rounded bg-gray-800" />
            {/* <div className="mx-auto" style={{ width: 'calc(100% - 60px)' }}> */}
            <Carousel
                opts={{
                    align: 'start',
                }}
                className="w-full max-w-sm md:max-w-7xl"
            >
                <CarouselContent>
                    {designs.map((item) => (
                        <CarouselItem key={item.id} className="sm:basis-1/2 lg:basis-1/3">
                            <LineupCard item={item} />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                {/* <CarouselPrevious className="" />
                <CarouselNext className="" /> */}
                <CarouselPrevious className="top-1/2 -left-0 z-10 -translate-y-1/2 border border-gray-400 bg-white/80 text-black hover:bg-white lg:-left-10" />
                <CarouselNext className="top-1/2 -right-0 z-10 -translate-y-1/2 border border-gray-400 bg-white/80 text-black hover:bg-white lg:-right-10" />
            </Carousel>
            {/* </div> */}
        </section>
    );
}

// LineupCard component
function LineupCard({ item }: { item: Design }) {
    return (
        <Card className="flex h-full flex-col justify-between rounded-2xl border-2 border-[#958585] bg-white">
            <CardHeader className="items-center">
                <MiniImageCarousel images={item.images} />
                <Link
                    href={route('brands.index', {
                        _query: {
                            tag: item.slug,
                        },
                    })}
                    className="font-poppins mt-2 mb-1 block rounded-lg bg-[#29A5D4] px-4 py-1 text-center text-lg font-medium text-white transition hover:bg-[#1e7ca6]"
                >
                    {item.name}
                </Link>
                <CompareToggle id={item.slug} />
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-2 px-2">
                {/* show scale feature */}
                {item.features
                    .filter((feature) => feature.type === 'scale')
                    .map((feature) => (
                        <FeatureScale key={feature.id} feature={feature} />
                    ))}

                {/* show boolean features */}
                <div className="features mx-auto mt-2 flex max-w-[400px] flex-col gap-1">
                    {item.features
                        .filter((feature) => feature.type === 'boolean')
                        .map((feature) => (
                            <FeatureBoolean key={feature.id} feature={feature} />
                        ))}
                </div>
            </CardContent>
        </Card>
    );
}

// CompareToggle component
function CompareToggle({ id }: { id: string }) {
    const [selected, setSelected] = useState(false);
    const [showNotify, setShowNotify] = useState(false);
    useEffect(() => {
        const compare = JSON.parse(localStorage.getItem('post_compare') || '[]');
        setSelected(compare.includes(id));
        setShowNotify(compare.length >= 2);
    }, [id]);
    const handleClick = () => {
        const compare = JSON.parse(localStorage.getItem('post_compare') || '[]');
        const idx = compare.indexOf(id);
        if (idx === -1) {
            compare.push(id);
        } else {
            compare.splice(idx, 1);
        }
        localStorage.setItem('post_compare', JSON.stringify(compare));
        setSelected(compare.includes(id));
        setShowNotify(compare.length >= 2);
    };

    return (
        <div className="mt-2 flex flex-col items-end">
            <button
                className={`compare-link inline-flex items-center gap-1 text-xs font-medium transition-colors select-none ${selected ? 'text-green-700' : 'text-red-600'}`}
                onClick={handleClick}
                type="button"
            >
                <span className="compare-icon text-lg">{selected ? '☑' : '☐'}</span>
                <span className="compare-text">Compare</span>
            </button>
            {showNotify && (
                <div className="compare-notify mt-1 flex justify-center">
                    <a href="/compare-design" className="rounded bg-red-600 px-2 py-0.5 text-xs font-normal text-white hover:bg-red-700">
                        Compare Now
                    </a>
                </div>
            )}
        </div>
    );
}
