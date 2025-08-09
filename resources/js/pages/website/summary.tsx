import { Button } from '@/components/ui/button';
import WebLayout from '@/layouts/web-layout';
import { Head, router } from '@inertiajs/react';

interface Order {
    order_number: string;
    tracking_number: string;
    total: string;
    status: string;
    payment_method: string;
    shipping_method: string;
    date: string;
    products: {
        id: number;
        name: string;
        image: string;
        quantity: number;
    }[];
}
export default function OrderSummary({ order }: { order: Order }) {
    return (
        <WebLayout>
            <Head title="Order Summary" />
            <main className="mx-auto mt-10 mb-10 max-w-7xl px-5 md:px-0">
                <div className="mx-auto mt-10 w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                    <div className="mb-6 text-center">
                        <p className="mb-1 text-lg text-gray-700">Thank you! 🎉</p>
                        <h2 className="text-2xl font-medium text-gray-900">Your order has been received</h2>
                    </div>

                    <div className="mb-8 flex flex-wrap items-center justify-center gap-6">
                        {order.products.map((product) => (
                            <div key={product.id} className="relative">
                                {/* bg-gray-100 */}
                                <div className="flex h-20 w-20 items-center justify-center rounded bg-gray-100 p-1">
                                    <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                                </div>
                                <div className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-xs text-white">
                                    {product.quantity}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mb-6 space-y-3">
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">Order Code:</p>
                            <p className="font-medium text-gray-900">{order.order_number}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">Trcking Number:</p>
                            <p className="font-medium text-gray-900">{order.tracking_number}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">Date:</p>
                            <p className="font-medium text-gray-900">{order.date}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">Total:</p>
                            <p className="font-medium text-gray-900">{order.total}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">Payment Method:</p>
                            <p className="font-medium text-gray-900">{order.payment_method}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">Shipping Method:</p>
                            <p className="font-medium text-gray-900">{order.shipping_method}</p>
                        </div>
                    </div>

                    {/* <Button variant="theme" className="w-full rounded-full font-medium" onClick={handleViewHistory}>
                        {trans('website.purchaseHistory')}
                    </Button> */}
                    <Button variant="theme-blue" className="w-full rounded-full font-medium" onClick={() => router.get(route('brands.index'))}>
                        Continue Shopping
                    </Button>
                </div>
            </main>
        </WebLayout>
    );
}
