import { Link } from '@inertiajs/react';
import { Button } from './ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

const slides = [
    {
        image: '/images/hero1.png',
        headline: 'Unleash the real protection',
        title: 'Plunge-proof',
        subheadline: 'The waterproof Frē Series for iPhone 16 has surfaced.',
        button: 'Shop Now',
    },
    {
        image: '/images/hero2.png',
        headline: 'Unleash the real protection',
        title: 'Plunge-proof',
        subheadline: 'The waterproof Frē Series for iPhone 16 has surfaced.',
        button: 'Shop Now',
    },
];

const HeroCarousel = () => {
    return (
        <Carousel className="relative h-[420px] w-full md:h-[500px]">
            <CarouselContent>
                {slides.map((slide, idx) => (
                    <CarouselItem key={idx} className="relative h-[420px] w-full md:h-[500px]">
                        <img src={slide.image} alt={slide.title} className="absolute inset-0 h-full w-full object-cover object-center" />
                        <div className="absolute inset-0 bg-black/20" />
                        <div className="absolute top-0 left-0 z-20 flex h-full w-full flex-col items-start justify-center px-8 text-white md:px-32">
                            <span className="font-poppins mb-2 text-lg opacity-80 md:text-xl">{slide.headline}</span>
                            <h2 className="font-fira mb-2 text-4xl font-bold md:text-6xl">{slide.title}</h2>
                            <p className="mb-6 text-base opacity-90 md:text-lg">{slide.subheadline}</p>
                            <Link href={route('brands.index')}>
                                <Button className="rounded bg-black px-6 py-2 text-white shadow hover:bg-gray-900">{slide.button}</Button>
                            </Link>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute top-1/2 left-4 z-30 -translate-y-1/2 rounded-full bg-white/70 p-2 hover:bg-white" />
            <CarouselNext className="absolute top-1/2 right-4 z-30 -translate-y-1/2 rounded-full bg-white/70 p-2 hover:bg-white" />
        </Carousel>
    );
};

export default HeroCarousel;
