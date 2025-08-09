import { calculateDiscount, calculateShipping, formatCurrency } from '@/lib/utils';
import { Order } from '@/types/order';
import { Package } from 'lucide-react';
import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';

export default function OrderItems({ order }: { order: Order }) {
    const subtotal = useMemo(
        () =>
            order.products.reduce((sum, item) => {
                return sum + Number(item.color.price) * item.quantity;
            }, 0),
        [order.products],
    );

    return (
        <Card>
            <CardHeader>
                <CardTitle>Order Items</CardTitle>
                <CardDescription>{order.products.length} item(s) in this order</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {order.products.map((item) => (
                        <div key={item.id} className="flex flex-col items-center gap-4 rounded-lg border p-4 md:flex-row">
                            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100">
                                <Package className="h-8 w-8 text-gray-400" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold">{item.product.brand}</h3>
                                <p className="text-sm text-gray-600">{item.product.model}</p>
                                <div className="mt-2 flex items-center gap-4">
                                    <span className="text-sm text-gray-500">Design: {item.product.design}</span>
                                    <span className="text-sm text-gray-500">Color: {item.color.name}</span>
                                    <span className="text-sm text-gray-500">SKU: {item.color.sku}</span>
                                </div>
                            </div>
                            <div className="flex w-full flex-1 items-center justify-between md:flex-0 md:flex-col md:items-end md:gap-0">
                                <p className="font-semibold">{formatCurrency(Number(item.color.price))}</p>
                                <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                                <p className="mt-1 text-lg font-bold">{formatCurrency(Number(item.color.price) * item.quantity)}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <Separator className="my-6" />
                <div className="space-y-2">
                    <div className="flex justify-end">
                        <div className="w-64">
                            <div className="flex items-center justify-between text-base font-bold">
                                <span>Sub total:</span>
                                <span>{formatCurrency(subtotal)}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <div className="w-64">
                            <div className="flex items-center justify-between text-base font-bold">
                                <span>Shipping:</span>
                                <span>{formatCurrency(calculateShipping(order.shipping_method))}</span>
                            </div>
                        </div>
                    </div>
                    {order.coupon && (
                        <div className="flex justify-end">
                            <div className="w-64">
                                <div className="flex items-center justify-between text-base font-bold">
                                    <span>Discount:</span>
                                    <span>-{formatCurrency(calculateDiscount(order.coupon, subtotal))}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end">
                        <div className="w-64">
                            <div className="flex items-center justify-between text-xl font-bold">
                                <span>Total:</span>
                                <span>{formatCurrency(order.total_price)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
