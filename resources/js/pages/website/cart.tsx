import EmptyCard from '@/components/empty-card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import WebLayout from '@/layouts/web-layout';
import { Cart } from '@/types/database';
import { Head, Link, router } from '@inertiajs/react';
import { X } from 'lucide-react';
import { useState } from 'react';

interface PageProps {
    cartItems: Cart[];
}
export default function ProductDetail({ cartItems }: PageProps) {
    const [products, setProducts] = useState<Cart[]>(cartItems);

    const handleUpdateQuantity = (productId: number, newQuantity: number) => {
        setProducts(products.map((product) => (product.id === productId ? { ...product, quantity: newQuantity } : product)));
        router.patch(
            route('cart.update', {
                cart: productId,
                quantity: newQuantity,
            }),
        );
    };

    const handleRemoveProduct = (productId: number) => {
        setProducts(products.filter((product) => product.id !== productId));
        router.delete(route('cart.destroy', productId));
    };

    const subtotal = products.reduce((acc, product) => acc + product.price * product.quantity, 0);

    const shippingCost = 0;
    const total = subtotal + shippingCost;

    return (
        <WebLayout>
            <Head title="Cart" />
            <section className="mx-auto max-w-7xl px-4 py-8">
                {products.length == 0 ? (
                    <EmptyCard
                        title="Your cart is empty"
                        description="Add some products to your cart to get started with your purchase."
                        icon="🛒"
                        actionText="Start Shopping"
                        onAction={() => router.get(route('brands.index'))}
                    />
                ) : (
                    <>
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                            <div className="lg:col-span-2">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-1/3">Product</TableHead>
                                            <TableHead className="w-1/6 text-center">Quantity</TableHead>
                                            <TableHead className="w-1/6 text-center">Price</TableHead>
                                            <TableHead className="w-1/6 text-center">Sub total</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {products.map((item) => {
                                            const outOfStock = item.productColor.stock == 0;
                                            const productName = `${item.product.model?.name} (${item.product.design.name})`;
                                            const thumbnail =
                                                item.product.design.images.length > 1 ? item.product.design.images[1] : item.product.design.images[0];

                                            return (
                                                <TableRow key={item.id}>
                                                    <TableCell>
                                                        <div className="flex items-center space-x-4">
                                                            <div className="h-16 w-16 overflow-hidden rounded-md bg-gray-100 p-1">
                                                                <img src={thumbnail} alt={productName} className="h-full w-full object-contain" />
                                                            </div>
                                                            <div className="space-y-2">
                                                                <div className="font-medium">{productName}</div>
                                                                <div className="text-sm text-gray-500">Color: {item.productColor.color.name}</div>
                                                                <button
                                                                    className="mt-1 flex cursor-pointer items-center text-sm text-gray-500 hover:text-red-500"
                                                                    onClick={() => handleRemoveProduct(item.id)}
                                                                >
                                                                    <X size={16} className="mr-1" /> Remove
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        <div className="flex items-center justify-center">
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                className="h-8 w-8 rounded-md"
                                                                onClick={() => handleUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                                                disabled={outOfStock}
                                                            >
                                                                -
                                                            </Button>
                                                            <span className="mx-2 w-8 text-center">{item.quantity}</span>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                className="h-8 w-8 rounded-md"
                                                                onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                                                disabled={outOfStock || item.productColor.stock == item.quantity}
                                                            >
                                                                +
                                                            </Button>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-center">${item.price}</TableCell>
                                                    <TableCell className="text-center">${(item.price * item.quantity).toFixed(2)}</TableCell>
                                                </TableRow>
                                            );
                                        })}
                                    </TableBody>
                                </Table>
                            </div>

                            <div className="lg:col-span-1">
                                <div className="rounded-lg border p-6">
                                    <h2 className="mb-6 text-lg font-medium">Cart summary</h2>

                                    {/* Totals */}
                                    <div className="mb-2 flex justify-between">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span>${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex items-center justify-between border-t pt-2 text-lg font-medium">
                                        <span>Total</span>
                                        <span>${total.toFixed(2)}</span>
                                    </div>

                                    {/* Checkout Button */}
                                    <Link href={route('checkout.index')}>
                                        <Button variant="theme-blue" className="mt-6 w-full">
                                            Checkout
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </section>
        </WebLayout>
    );
}
