import WebLayout from '@/layouts/web-layout';
import { useState } from 'react';
import ProductCard from '../../components/ProductCard';

// Dummy data for demonstration
const allProducts = [
    {
        id: 1,
        name: 'iPhone 16 Pro Max Abstract Case',
        price: 100,
        design: 'Abstract',
        images: ['/images/flag-lineup-carousel.png'],
        features: [
            { label: 'Style', left: 'Conventional', right: 'Unique' },
            { label: 'Innovation', left: 'Conventional', right: 'Advanced' },
            { label: 'Button Feel', left: 'Mushy', right: 'Crisp' },
            { label: 'Weight', left: 'Heavy', right: 'Ultra-Light' },
            { label: 'Profile', left: 'Thin', right: 'Thick' },
            { label: 'DROP+ Rating', left: '1x', right: '7x' },
            { label: 'test style', left: '1x', right: '7x' },
        ],
        icons: [
            { label: 'Sound Canal', checked: false },
            { label: 'Individual Lens Protection', checked: false },
            { label: 'Floating Shell', checked: false },
        ],
        colors: ['#000', '#fff', '#f00'],
    },
    {
        id: 2,
        name: 'iPhone 16 Pro Max Cartoon Case',
        price: 100,
        design: 'Cartoon',
        images: ['/images/flag-lineup-carousel.png'],
        features: [
            { label: 'Style', left: 'Conventional', right: 'Unique' },
            { label: 'Innovation', left: 'Conventional', right: 'Advanced' },
            { label: 'Button Feel', left: 'Mushy', right: 'Crisp' },
            { label: 'Weight', left: 'Heavy', right: 'Ultra-Light' },
            { label: 'Profile', left: 'Thin', right: 'Thick' },
            { label: 'DROP+ Rating', left: '1x', right: '7x' },
            { label: 'test style', left: '1x', right: '7x' },
        ],
        icons: [
            { label: 'Sound Canal', checked: false },
            { label: 'Individual Lens Protection', checked: false },
            { label: 'Floating Shell', checked: false },
        ],
        colors: ['#000', '#fff', '#f00'],
    },
    {
        id: 3,
        name: 'iPhone 16 Pro Max Floral Case',
        price: 100,
        design: 'Floral',
        images: ['/images/flag-lineup-carousel.png'],
        features: [
            { label: 'Style', left: 'Conventional', right: 'Unique' },
            { label: 'Innovation', left: 'Conventional', right: 'Advanced' },
            { label: 'Button Feel', left: 'Mushy', right: 'Crisp' },
            { label: 'Weight', left: 'Heavy', right: 'Ultra-Light' },
            { label: 'Profile', left: 'Thin', right: 'Thick' },
            { label: 'DROP+ Rating', left: '1x', right: '7x' },
            { label: 'test style', left: '1x', right: '7x' },
        ],
        icons: [
            { label: 'Sound Canal', checked: false },
            { label: 'Individual Lens Protection', checked: false },
            { label: 'Floating Shell', checked: false },
        ],
        colors: ['#000', '#fff', '#f00'],
    },
    {
        id: 4,
        name: 'iPhone 16 Pro Max Marble Case',
        price: 100,
        design: 'Marble',
        images: ['/images/flag-lineup-carousel.png'],
        features: [
            { label: 'Style', left: 'Conventional', right: 'Unique' },
            { label: 'Innovation', left: 'Conventional', right: 'Advanced' },
            { label: 'Button Feel', left: 'Mushy', right: 'Crisp' },
            { label: 'Weight', left: 'Heavy', right: 'Ultra-Light' },
            { label: 'Profile', left: 'Thin', right: 'Thick' },
        ],
        icons: [
            { label: 'Sound Canal', checked: false },
            { label: 'Individual Lens Protection', checked: false },
            { label: 'Floating Shell', checked: false },
        ],
        colors: ['#000', '#fff', '#f00'],
    },
    {
        id: 5,
        name: 'iPhone 16 Pro Max Minimal Case',
        price: 100,
        design: 'Minimal',
        images: ['/images/flag-lineup-carousel.png'],
        features: [
            { label: 'Style', left: 'Conventional', right: 'Unique' },
            { label: 'Innovation', left: 'Conventional', right: 'Advanced' },
            { label: 'Button Feel', left: 'Mushy', right: 'Crisp' },
            { label: 'Weight', left: 'Heavy', right: 'Ultra-Light' },
            { label: 'Profile', left: 'Thin', right: 'Thick' },
        ],
        icons: [
            { label: 'Sound Canal', checked: false },
            { label: 'Individual Lens Protection', checked: false },
            { label: 'Floating Shell', checked: false },
        ],
        colors: ['#000', '#fff', '#f00'],
    },
    // ...add more products
];

const designOptions = ['Abstract', 'Cartoon', 'Floral', 'Marble', 'Minimal'];

export default function ProductCategoryPage() {
    const [selectedDesigns, setSelectedDesigns] = useState<string[]>([]);

    // Filter products by selected designs
    const filteredProducts = selectedDesigns.length ? allProducts.filter((p) => selectedDesigns.includes(p.design)) : allProducts;

    function handleDesignChange(design: string) {
        setSelectedDesigns((prev) => (prev.includes(design) ? prev.filter((d) => d !== design) : [...prev, design]));
    }

    return (
        <WebLayout>
            <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8">
                {/* Sidebar filter */}
                <aside className="w-48 flex-shrink-0">
                    <div className="mb-4 text-xl font-bold">filter</div>
                    <div className="mb-2 font-medium">Design</div>
                    <div className="flex flex-col gap-2">
                        {designOptions.map((design) => (
                            <label key={design} className="flex items-center gap-2 text-gray-700">
                                <input
                                    type="checkbox"
                                    checked={selectedDesigns.includes(design)}
                                    onChange={() => handleDesignChange(design)}
                                    className="accent-gray-800"
                                />
                                {design}
                            </label>
                        ))}
                    </div>
                </aside>
                {/* Product cards */}
                <main className="grid flex-1 grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            name={product.name}
                            price={product.price}
                            images={product.images}
                            features={product.features}
                            icons={product.icons}
                            colors={product.colors}
                            showCarousel={false}
                            showColorPicker={true}
                            showAddToCart={true}
                        />
                    ))}
                </main>
            </div>
        </WebLayout>
    );
}
