import { cn } from '@/lib/utils';
import { Brand } from '@/types/database';
import { Link } from '@inertiajs/react';

interface PageProps {
    brands: Brand[];
}
const BrandSelect = ({ brands }: PageProps) => {
    const params = new URLSearchParams(window.location.search);
    const tag = params.get('tag') || '';

    return (
        <section className="flex w-full flex-col items-center justify-center py-10">
            <h2 className="font-fira mb-8 text-center text-3xl font-medium text-gray-800 md:text-4xl">Select Your Phone Brand</h2>
            <div
                className={cn(
                    brands.length <= 2 && 'flex items-center gap-2',
                    brands.length > 2 && 'grid grid-cols-2 items-center gap-4 sm:grid-cols-3',
                )}
            >
                {brands.map((brand) => (
                    <Link
                        key={brand.id}
                        href={route('brands.show', {
                            brand: brand.slug,
                            ...(tag && {
                                _query: {
                                    tag: tag,
                                },
                            }),
                        })}
                        className="brand-item relative flex h-20 w-20 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-[#ddd] bg-[#f9f9f9] p-2 text-center transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg md:h-30 md:w-30"
                    >
                        <img
                            src={brand.image}
                            alt={brand.name}
                            className="absolute top-1/2 left-1/2 h-4/5 w-4/5 rounded-[8px] object-contain"
                            style={{ transform: 'translate(-50%, -50%)' }}
                            loading="lazy"
                        />
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default BrandSelect;
