import { type CarouselApi } from '@/components/ui/carousel';
import { Technology } from '@/types/database';
import { useEffect, useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

type TechCarouselDotsProps = {
    slidesCount: number;
    selectedIndex: number;
    onSelect: (idx: number) => void;
};
function TechCarouselDots({ slidesCount, selectedIndex, onSelect }: TechCarouselDotsProps) {
    return (
        <div className="-mt-5 flex justify-center md:mt-0 lg:mt-8">
            {Array.from({ length: slidesCount }).map((_, i) => (
                <button
                    key={i}
                    type="button"
                    className={`mx-1 h-3 w-3 rounded-full border-none transition-colors duration-200 outline-none ${selectedIndex === i ? 'bg-gray-800' : 'bg-gray-300'}`}
                    onClick={() => onSelect(i)}
                    aria-label={`Go to slide ${i + 1}`}
                />
            ))}
        </div>
    );
}

export default function TechnologiesSection({ videos }: { videos: Technology[] }) {
    // Responsive slides per view
    const [slidesToShow] = useState(videos.length);

    // Embla carousel API
    const [api, setApi] = useState<CarouselApi>();
    const [selectedIndex, setSelectedIndex] = useState(0);

    useEffect(() => {
        if (!api) return;
        const onSelect = () => {
            const idx = api.selectedScrollSnap();
            setSelectedIndex(idx);
        };
        api.on('select', onSelect);
        onSelect();
        return () => {
            api.off('select', onSelect);
        };
    }, [api]);

    const goTo = (idx: number) => {
        if (api) api.scrollTo(idx);
    };

    return (
        <section className="flex w-full flex-col items-center bg-white py-6">
            <h2 className="font-fira mb-8 text-center text-5xl font-bold text-gray-800">Technology</h2>
            <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center">
                <Carousel opts={{ align: 'start', slidesToScroll: 1 }} setApi={setApi} className="w-full">
                    <CarouselPrevious className="absolute top-1/2 -left-2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 shadow-md hover:bg-white hover:text-gray-700 md:-left-4 md:h-12 md:w-12 lg:-left-8" />
                    <CarouselContent className="mt-6 mb-12 flex items-center">
                        {videos.map((item, idx) => (
                            <CarouselItem key={idx} className="flex flex-col items-center justify-center px-2">
                                <div className="relative flex max-h-100 w-[80%] items-center justify-center rounded-lg bg-white">
                                    <video src={item.url} className="h-full w-full rounded-lg object-cover" controls={true} muted />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselNext className="absolute top-1/2 -right-0 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 shadow-md hover:bg-white hover:text-gray-700 md:-right-4 md:h-12 md:w-12 lg:-right-8" />
                </Carousel>
                {/* Dots for 9 items, 3 per view */}
                <TechCarouselDots slidesCount={slidesToShow} selectedIndex={selectedIndex} onSelect={goTo} />
            </div>
        </section>
    );
}
