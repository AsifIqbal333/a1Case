import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { OrderStatus, User, type BreadcrumbItem } from '@/types';
import { ChartData } from '@/types/database';
import { Head, Link } from '@inertiajs/react';
import { DollarSign, Eye, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { RenderAreaChart } from './area-chart';
import { RenderBarChart } from './bar-chart';
import { MonthlyTrend } from './monthly-trend';
import { OrderByStatus } from './order-by-status';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface Customer extends User {
    totalOrders: number;
    totalSpent: number;
}

interface Order {
    id: number;
    uuid: string;
    user_id: number;
    number: string;
    tracking_number: string;
    total_price: number;
    status: OrderStatus;
    payment_method: string;
    payment_identifier?: string;
    shipping_method: string;
    created_at: string;
    updated_at: string;
    user: User;
}

interface PageProps {
    orders: Order[];
    customers: Customer[];
    metrics: {
        totalRevenue: number;
        totalOrders: number;
        totalCustomers: number;
        avgOrderValue: number;
    };
    chart: {
        ordersTrend: ChartData[];
        revenueTrend: ChartData[];
        ordersByStatus: ChartData[];
        topBrandsByOrders: ChartData[];
        topModelsByOrders: ChartData[];
        monthlyTrend: ChartData[];
    };
}

export default function Dashboard({ orders, customers, metrics, chart }: PageProps) {
    function orderStatus(status: OrderStatus) {
        switch (status) {
            case 'delivered':
                return 'default';
            case 'shipped':
                return 'secondary';
            case 'processing':
                return 'outline';
            case 'cancelled':
                return 'destructive';
            default:
                return 'secondary';
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="min-h-screen space-y-6 bg-gray-50 p-6">
                {/* <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <Heading title="Dashboard" />

                    <div className="flex flex-col gap-2 sm:flex-row">
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <Input
                                type="date"
                                value={startDate}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStartDate(e.target.value)}
                                className="w-auto"
                            />
                            <span>to</span>
                            <Input
                                type="date"
                                value={endDate}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEndDate(e.target.value)}
                                className="w-auto"
                            />
                        </div>
                    </div>
                </div> */}

                {/* Key Metrics */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                            <DollarSign className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                ${Number(metrics.totalRevenue).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                            </div>
                            {/* <p className="text-muted-foreground text-xs">+12% from last period</p> */}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                            <ShoppingCart className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {Number(metrics.totalOrders).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                            </div>
                            {/* <p className="text-muted-foreground text-xs">+8% from last period</p> */}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">New Customers</CardTitle>
                            <Users className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {Number(metrics.totalCustomers).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                            </div>
                            {/* <p className="text-muted-foreground text-xs">+15% from last period</p> */}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
                            <TrendingUp className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                ${Number(metrics.avgOrderValue).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                            </div>
                            {/* <p className="text-muted-foreground text-xs">+3% from last period</p> */}
                        </CardContent>
                    </Card>
                </div>

                {/* Charts Rows */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <RenderAreaChart heading="Orders Trend" description="Daily orders over month" label="Orders" chartData={chart.ordersTrend} />
                    <MonthlyTrend chartData={chart.monthlyTrend} />
                    <RenderAreaChart heading="Revenue Trend" description="Daily revenue over month" label="Revenue" chartData={chart.revenueTrend} />
                    <OrderByStatus chartData={chart.ordersByStatus} />
                    <RenderBarChart
                        heading="Top Brands by Orders"
                        description="Best performing brands"
                        label="Orders"
                        chartData={chart.topBrandsByOrders}
                    />
                    <RenderBarChart
                        heading="Top Models by Orders"
                        description="Best performing models"
                        label="Orders"
                        chartData={chart.topModelsByOrders}
                    />
                </div>
                {/* Charts Row 2 */}
                {/* <div className="grid grid-cols-1 gap-6 lg:grid-cols-2"></div> */}

                {/* Tables */}
                <div className="grid grid-cols-1 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Orders</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableCaption>A list of your recent orders.</TableCaption>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Order ID</TableHead>
                                            <TableHead>Customer</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {orders.map((order) => (
                                            <TableRow key={order.id}>
                                                <TableCell>{order.number}</TableCell>
                                                <TableCell>
                                                    <div className="flex flex-col gap-2">
                                                        <span>{order.user.name}</span>
                                                        <span>
                                                            {order.user.email} {order.user.phone && `(${order.user.phone})`}
                                                        </span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    ${Number(order.total_price).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant={orderStatus(order.status)} className="capitalize">
                                                        {order.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Link href={route('admin.orders.show', order.id)}>
                                                        <Button variant="outline" size="sm" className="cursor-pointer">
                                                            <Eye className="mr-2 h-4 w-4" />
                                                            View
                                                        </Button>
                                                    </Link>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Top Customers</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableCaption>Customers by total spending</TableCaption>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Customer</TableHead>
                                            <TableHead>Orders</TableHead>
                                            <TableHead>Total Spent</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {customers.map((customer) => (
                                            <TableRow key={customer.id}>
                                                <TableCell>
                                                    <div className="flex flex-col gap-2">
                                                        <span>{customer.name}</span>
                                                        <span>
                                                            {customer.email} {customer.phone && `(${customer.phone})`}
                                                        </span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{customer.totalOrders}</TableCell>
                                                <TableCell>
                                                    ${Number(customer.totalSpent).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant={!customer.blocked_at ? 'default' : 'destructive'}>
                                                        {customer.blocked_at ? 'Blocked' : 'Active'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Link href={route('admin.customers.show', customer.id)}>
                                                        <Button variant="outline" size="sm" className="cursor-pointer">
                                                            <Eye className="mr-2 h-4 w-4" />
                                                            View
                                                        </Button>
                                                    </Link>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
