import Heading from '@/components/heading';
import IconForStatus from '@/components/status-icon';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Order } from '@/types/order';
import { Head, router } from '@inertiajs/react';
import {
    AlertCircle,
    Calendar,
    CheckCircle,
    Clock,
    CreditCard,
    Edit3,
    Hash,
    Mail,
    MapPin,
    Package,
    PackageCheck,
    Phone,
    Ticket,
    Truck,
    User,
    XCircle,
} from 'lucide-react';
import React, { useState } from 'react';

interface OrderDetailsProps {
    order: Order;
}

const OrderDetails: React.FC<OrderDetailsProps> = ({ order }) => {
    const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

    const statusConfig = {
        pending: { color: 'bg-yellow-100 text-yellow-800', icon: Clock, label: 'Pending' },
        processing: { color: 'bg-blue-100 text-blue-800', icon: AlertCircle, label: 'Processing' },
        dispatched: { color: 'bg-purple-100 text-purple-800', icon: Package, label: 'Dispatched' },
        shipped: { color: 'bg-indigo-100 text-indigo-800', icon: Truck, label: 'Shipped' },
        delivered: { color: 'bg-purple-100 text-purple-800', icon: PackageCheck, label: 'Delivered' },
        completed: { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Completed' },
        cancelled: { color: 'bg-red-100 text-red-800', icon: XCircle, label: 'Cancelled' },
    };

    const handleStatusUpdate = async (newStatus: string) => {
        setIsUpdatingStatus(true);
        try {
            router.patch(
                route('admin.orders.update-status', order.id),
                {
                    status: newStatus,
                },
                {
                    onSuccess: () => {
                        // Handle success
                    },
                    onError: (errors) => {
                        console.error('Error updating status:', errors);
                    },
                    onFinish: () => {
                        setIsUpdatingStatus(false);
                    },
                },
            );
        } catch (error) {
            console.error('Error updating order status:', error);
            setIsUpdatingStatus(false);
        }
    };

    const formatCurrency = (amount: number): string => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    const formatDate = (dateString: string): string => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const StatusIcon = statusConfig[order.status]?.icon || Clock;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Orders',
            href: route('admin.orders.index'),
        },
        {
            title: 'Order Detail',
            href: route('admin.orders.index'),
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Order #${order.number}`} />

            <div id="print-section" className="container mx-auto max-w-7xl px-4 py-8">
                {/* Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between">
                    <Heading title={`Order #${order.number}`} description={`Placed on ${formatDate(order.created_at)}`} />
                    <div className="flex items-center gap-4">
                        <Badge className={`${statusConfig[order.status]?.color} flex items-center gap-2 px-3 py-2`}>
                            <StatusIcon className="h-4 w-4" />
                            {statusConfig[order.status]?.label}
                        </Badge>
                        <Select value={order.status} onValueChange={handleStatusUpdate} disabled={isUpdatingStatus}>
                            <SelectTrigger className="w-40">
                                <SelectValue placeholder="Update Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="processing">Processing</SelectItem>
                                <SelectItem value="dispatched">Dispatched</SelectItem>
                                <SelectItem value="shipped">Shipped</SelectItem>
                                <SelectItem value="delivered">Delivered</SelectItem>
                                <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="space-y-6 lg:col-span-2">
                        {/* Order Summary */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Package className="h-5 w-5" />
                                    Order Summary
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                                    <div className="rounded-lg bg-gray-50 p-4 text-center">
                                        <Hash className="mx-auto mb-2 h-8 w-8 text-gray-600" />
                                        <p className="text-sm text-gray-600">Order ID</p>
                                        <p className="text-sm font-semibold md:text-base">{order.number}</p>
                                    </div>
                                    <div className="rounded-lg bg-gray-50 p-4 text-center">
                                        <Truck className="mx-auto mb-2 h-8 w-8 text-gray-600" />
                                        <p className="text-sm text-gray-600">Tracking</p>
                                        <p className="text-sm font-semibold md:text-base">{order.tracking_number}</p>
                                    </div>
                                    <div className="rounded-lg bg-gray-50 p-4 text-center">
                                        <CreditCard className="mx-auto mb-2 h-8 w-8 text-gray-600" />
                                        <p className="text-sm text-gray-600">Payment</p>
                                        <p className="text-sm font-semibold capitalize md:text-base">{order.payment_method.replace('-', ' ')}</p>
                                    </div>
                                    <div className="rounded-lg bg-gray-50 p-4 text-center">
                                        <Package className="mx-auto mb-2 h-8 w-8 text-gray-600" />
                                        <p className="text-sm text-gray-600">Shipping</p>
                                        <p className="text-sm font-semibold capitalize md:text-base">{order.shipping_method}</p>
                                    </div>
                                </div>

                                {order.payment_identifier && (
                                    <Alert className="mb-4">
                                        <CreditCard className="h-4 w-4" />
                                        <AlertDescription>
                                            Payment Transaction ID: <span className="font-mono">{order.payment_identifier}</span>
                                        </AlertDescription>
                                    </Alert>
                                )}
                            </CardContent>
                        </Card>

                        {/* Order Items */}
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

                                <div className="flex justify-end">
                                    <div className="w-64">
                                        <div className="flex items-center justify-between text-xl font-bold">
                                            <span>Total:</span>
                                            <span>{formatCurrency(order.total_price)}</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Customer Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <User className="h-5 w-5" />
                                    Customer Information
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={order.user.avatar} />
                                        <AvatarFallback>
                                            {order.user.name
                                                .split(' ')
                                                .map((n) => n[0])
                                                .join('')
                                                .toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{order.user.name}</p>
                                        <p className="text-sm text-gray-600">Customer ID: {order.user.id}</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Mail className="h-4 w-4 text-gray-500" />
                                        <span className="text-sm">{order.user.email}</span>
                                    </div>
                                    {order.user.phone && (
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-4 w-4 text-gray-500" />
                                            <span className="text-sm">{order.user.phone}</span>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* coupon */}
                        {order.coupon && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Ticket className="h-5 w-5" />
                                        Coupon Applied
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-semibold">{order.coupon.code}</p>
                                        <p className="text-xs text-gray-600">{order.coupon.formatted_discount}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Shipping Address */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <MapPin className="h-5 w-5" />
                                    Shipping Address
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-1 text-sm">
                                    <p className="font-semibold">{order.user.name}</p>
                                    <p>{order.shipping.address}</p>
                                    <p>
                                        {order.shipping.city}, {order.shipping.state} {order.shipping.zip_code}
                                    </p>
                                    <p>{order.shipping.country}</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Billing Address */}
                        {order.billing && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <CreditCard className="h-5 w-5" />
                                        Billing Address
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-1 text-sm">
                                        <p className="font-semibold">{order.user.name}</p>
                                        <p>{order.billing.address}</p>
                                        <p>
                                            {order.billing.city}, {order.billing.state} {order.billing.zip_code}
                                        </p>
                                        <p>{order.billing.country}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Order Timeline */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Calendar className="h-5 w-5" />
                                    Order Timeline
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                                            <CheckCircle className="h-4 w-4 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold">Order Placed</p>
                                            <p className="text-xs text-gray-600">{formatDate(order.created_at)}</p>
                                        </div>
                                    </div>
                                    {order.logs.map((log) => (
                                        <div key={log.id} className="flex items-center gap-3">
                                            <IconForStatus status={log.status} />
                                            <div>
                                                <p className="text-sm font-semibold capitalize">Order {log.status}</p>
                                                <p className="text-xs text-gray-600">{formatDate(log.created_at)}</p>
                                            </div>
                                        </div>
                                    ))}
                                    {/* {order.status !== 'pending' && (
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                                                <StatusIcon className="h-4 w-4 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold">Status: {statusConfig[order.status]?.label}</p>
                                                <p className="text-xs text-gray-600">{formatDate(order.updated_at)}</p>
                                            </div>
                                        </div>
                                    )} */}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Button variant="outline" className="w-full justify-start" onClick={() => window.print()}>
                                    <Edit3 className="mr-2 h-4 w-4" />
                                    Print Order
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start"
                                    onClick={() => router.get(route('admin.orders.invoice', order.id))}
                                >
                                    <CreditCard className="mr-2 h-4 w-4" />
                                    View Invoice
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start"
                                    onClick={() => router.get(route('admin.customers.show', order.user_id))}
                                >
                                    <User className="mr-2 h-4 w-4" />
                                    View Customer
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default OrderDetails;
