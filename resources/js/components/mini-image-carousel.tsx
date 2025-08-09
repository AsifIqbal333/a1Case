import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

export default function MiniImageCarousel({ images }: { images: string[] }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (images.length === 0) return;

        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 2000);
        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <div className="relative mb-2 flex w-full items-center justify-center">
            <img
                src={images[index]}
                alt="Design preview"
                className="h-40 rounded-lg object-contain transition-all duration-300"
                style={{ maxWidth: 220 }}
            />
            {images.length > 1 && (
                <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
                    {images.map((_, i) => (
                        <span key={i} className={cn('h-2 w-2 rounded-full', i === index ? 'bg-red-500' : 'bg-gray-300')} />
                    ))}
                </div>
            )}
        </div>
    );
}
