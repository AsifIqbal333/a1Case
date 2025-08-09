import { cn } from '@/lib/utils';

export default function BarScale({ activeIndex }: { activeIndex: number }) {
    return (
        <div className="my-1 flex h-3 items-center justify-center gap-1">
            {[...Array(7)].map((_, i) => {
                const isActive = i == activeIndex - 1;
                return (
                    <div key={i} className={cn('relative h-0.5 w-2.5 rounded bg-gray-400', isActive && 'bar-active')}>
                        {isActive && <span className="absolute -top-1.25 left-1/2 h-3 w-0.5 -translate-x-1/2 animate-pulse rounded bg-red-500" />}
                    </div>
                );
            })}
        </div>
    );
}
