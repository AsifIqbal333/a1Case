import { useState } from 'react';
import MiniImageCarousel from './mini-image-carousel';

type Feature = { label: string; left: string; right: string };
type Icon = { label: string; checked: boolean };

type ProductCardProps = {
    name: string;
    price: number;
    images: string[];
    features: Feature[];
    icons: Icon[];
    colors?: string[];
    showCarousel?: boolean;
    showColorPicker?: boolean;
    showAddToCart?: boolean;
};

export default function ProductCard({
    name,
    price,
    images,
    features,
    icons,
    colors = [],
    showCarousel = false,
    showColorPicker = false,
    showAddToCart = false,
}: ProductCardProps) {
    const [selectedColor, setSelectedColor] = useState(colors[0] || '');

    return (
        <div className="mx-auto flex max-w-xs flex-col items-center rounded-2xl border border-gray-200 bg-white p-6 text-gray-800 shadow">
            {/* Image or Carousel */}
            {showCarousel && images.length > 1 ? (
                <MiniImageCarousel images={images} />
            ) : (
                <img src={images[0]} alt={name} className="mb-4 h-40 w-full object-contain" />
            )}
            <div className="mb-1 text-center text-lg font-bold text-black">{name}</div>
            <div className="mb-2 text-center">${price.toFixed(2)}</div>
            <div className="mb-2 w-full text-sm">
                {features.map((f, i) => (
                    <div className="my-1 grid grid-cols-3 items-center text-sm" key={i}>
                        <span className="font-roboto text-right text-base text-gray-500">{f.left}</span>
                        <span className="font-poppins mx-2 text-center text-base font-medium text-black">{f.label}</span>
                        <span className="font-roboto text-left text-base text-gray-700">{f.right}</span>
                    </div>
                ))}
            </div>
            <div className="mb-2 w-full text-sm">
                {icons.map((icon, i) => (
                    <div className="flex items-center justify-between" key={i}>
                        <span>{icon.label}</span>
                        <span className="ml-2">{icon.checked ? '✅' : '❌'}</span>
                    </div>
                ))}
            </div>
            {showColorPicker && colors.length > 0 && (
                <div className="mb-3 flex w-full items-center justify-center gap-2">
                    <span className="font-semibold">Color</span>
                    {colors.map((color) => (
                        <button
                            key={color}
                            className={`h-6 w-6 rounded-full border-2 ${selectedColor === color ? 'border-black' : 'border-gray-300'}`}
                            style={{ background: color }}
                            onClick={() => setSelectedColor(color)}
                            aria-label={`Choose color ${color}`}
                        />
                    ))}
                </div>
            )}
            {showAddToCart && (
                <button className="w-full rounded bg-gray-800 py-2 font-semibold text-white transition hover:bg-gray-900">Add to cart</button>
            )}
        </div>
    );
}
