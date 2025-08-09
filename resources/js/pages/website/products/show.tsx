import { Button } from '@/components/ui/button';
import WebLayout from '@/layouts/web-layout';
import { cn } from '@/lib/utils';
import { BrandModel, Design, Product, ProductColor } from '@/types/database';
import { Head, router } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useState } from 'react';

interface PageProps {
    model: BrandModel;
    product: Product;
    design: Design;
}
export default function ProductDetail({ model, product, design }: PageProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
    const [quantity, setQuantity] = useState<number>(1);
    const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);

    // Image carousel controls
    const goToNextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex === design.images.length - 1 ? 0 : prevIndex + 1));
    };

    const goToPrevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? design.images.length - 1 : prevIndex - 1));
    };

    const handleThumbnailClick = (index: number) => {
        setCurrentImageIndex(index);
    };

    const handleColorSelect = (color: ProductColor) => {
        setSelectedColor(color);
    };

    const handleQuantityChange = (amount: number) => {
        const newQuantity = quantity + amount;
        if (newQuantity >= 1) {
            setQuantity(newQuantity);
        }
    };

    const handleInputQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value >= 1) {
            setQuantity(value);
        }
    };
    const rating = 5;

    // Render stars based on rating
    const renderStars = useCallback(() => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(
                <span key={i} className={`${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                    ★
                </span>,
            );
        }
        return stars;
    }, [rating]);

    const outOfStock = selectedColor.stock == 0;

    const addToCart = async () => {
        router.post(
            route('cart.store'),
            {
                product_id: product.id,
                product_color_id: selectedColor.id,
                quantity: quantity,
            },
            {
                onSuccess: () => {},
                onError: () => {},
            },
        );
    };

    return (
        <WebLayout>
            <Head title={`${model.name} ${design.name} Phone Case`} />
            <section className="mx-auto max-w-7xl px-4 py-8">
                {/*  product details */}
                <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                    {/* Product Images Section */}
                    <div className="space-y-4">
                        {/* Main image with new tag and discount */}
                        <div className="relative overflow-hidden rounded-lg bg-gray-100">
                            {/* current product image */}
                            <div className="relative">
                                <img
                                    src={design.images[currentImageIndex] || '/api/placeholder/500/500'}
                                    alt={design.name}
                                    className="h-72 w-full object-contain md:h-96"
                                />

                                {/* Navigation buttons */}
                                <button
                                    onClick={goToPrevImage}
                                    className="absolute top-1/2 left-2 -translate-y-1/2 transform cursor-pointer rounded-full bg-white p-2 shadow-md"
                                >
                                    <span className="sr-only">Previous</span>
                                    <ChevronLeft size={18} />
                                </button>
                                <button
                                    onClick={goToNextImage}
                                    className="absolute top-1/2 right-2 -translate-y-1/2 transform cursor-pointer rounded-full bg-white p-2 shadow-md"
                                >
                                    <span className="sr-only">Next</span>
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Thumbnail images */}
                        <div className="flex space-x-2 overflow-x-auto pb-2">
                            {design.images.map((image, index) => (
                                <button
                                    key={image}
                                    className={`h-24 w-24 flex-shrink-0 border-2 ${currentImageIndex === index ? 'border-black' : 'border-gray-200'}`}
                                    onClick={() => handleThumbnailClick(index)}
                                >
                                    <img src={image} alt={'product image'} className="h-full w-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Details Section */}
                    <div>
                        <div className="mb-2 flex items-center">
                            <div className="flex text-lg">{renderStars()}</div>
                            <span className="ml-2 text-sm text-gray-600">5 Reviews</span>
                        </div>

                        <h2 className="mb-2 text-3xl font-bold">{design.name}</h2>

                        <div className="mb-6 flex items-center space-x-3">
                            <span className="text-2xl font-bold">${selectedColor.price}</span>
                        </div>

                        <div className="mb-6">
                            <div className="mb-2 flex items-center">
                                <p className="text-gray-700">Choose Color</p>
                                <ChevronRight size={17} className="ml-1 text-gray-700" />
                            </div>
                            <p className="mb-3 font-medium">{selectedColor.color.name}</p>
                            <div className="flex space-x-2">
                                {product.colors.map((item) => (
                                    <button
                                        key={item.id}
                                        className={cn(
                                            'h-6 w-6 rounded-full border-2',
                                            selectedColor.id === item.id ? 'border-black' : 'border-gray-200',
                                        )}
                                        onClick={() => handleColorSelect(item)}
                                        style={{ backgroundColor: item.color.code }}
                                    ></button>
                                ))}
                            </div>
                        </div>

                        <div className="mb-6 flex items-center space-x-2">
                            <div className="flex rounded-md border border-gray-300">
                                <button
                                    className="cursor-pointer border-r border-gray-300 px-3 py-2"
                                    onClick={() => handleQuantityChange(-1)}
                                    disabled={outOfStock}
                                >
                                    -
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={handleInputQuantityChange}
                                    className="no-spinner w-12 text-center outline-none"
                                    min={1}
                                    max={selectedColor.stock}
                                    disabled
                                />
                                <button
                                    className="cursor-pointer border-l border-gray-300 px-3 py-2"
                                    onClick={() => handleQuantityChange(1)}
                                    disabled={outOfStock || selectedColor.stock == quantity}
                                >
                                    +
                                </button>
                            </div>
                            {outOfStock && <p className="text-red-500">Out of stock</p>}

                            {/* <Button variant="outline-theme" className="">
                                <Heart size={18} />
                                <span>{trans('website.wishlist')}</span>
                            </Button> */}
                        </div>

                        <Button variant="theme-blue" className="w-full py-5 capitalize" onClick={addToCart} disabled={outOfStock}>
                            Add to cart
                        </Button>

                        <div className="mt-6 grid grid-cols-2 gap-4 border-t pt-4 text-sm">
                            <div>
                                <p className="text-gray-500">SKU</p>
                                <p>{selectedColor.sku}</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Categories</p>
                                <p>
                                    {model.brand ? `${model.brand.name}, ` : ''} {model.name}
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-500">Tag</p>
                                <p>{model.name}</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Brand</p>
                                <p>{model.brand?.name}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* product description */}
                <div className="mt-8 mb-3 rounded bg-[#1177b0] p-2">
                    <h3 className="text-xl font-semibold text-white">Description</h3>
                </div>
                <div className="prose" dangerouslySetInnerHTML={{ __html: product.description }}></div>
            </section>
        </WebLayout>
    );
}
