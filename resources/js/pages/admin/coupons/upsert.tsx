import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Coupon, CouponType } from '@/types/database';
import { Head, useForm } from '@inertiajs/react';
import { format } from 'date-fns';
import { CalendarIcon, Info } from 'lucide-react';
import { FormEventHandler, useEffect, useState } from 'react';

type BrandForm = {
    type: CouponType | string;
    code: string;
    discount: number;
    usage_limit: number | null;
    start_date: Date | undefined;
    end_date: Date | undefined;
};

export default function UpsertCoupon({ coupon }: { coupon?: Coupon }) {
    const [startDate, setStartDate] = useState<Date | undefined>(coupon ? new Date(coupon.start_date) : undefined);
    const [endDate, setEndDate] = useState<Date | undefined>(coupon && coupon.end_date !== '-' ? new Date(coupon.end_date) : undefined);

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Coupons',
            href: route('admin.coupons.index'),
        },
        {
            title: coupon ? 'Update' : 'Create',
            href: route('admin.coupons.create'),
        },
    ];

    const { data, setData, post, patch, errors, processing } = useForm<Required<BrandForm>>({
        type: coupon ? coupon.type : '',
        code: coupon ? coupon.code : '',
        discount: coupon ? coupon.discount : 0,
        usage_limit: coupon ? coupon.usageLimit : null,
        start_date: coupon ? new Date(coupon.start_date) : undefined,
        end_date: coupon ? new Date(coupon.end_date) : undefined,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (coupon) {
            patch(route('admin.coupons.update', coupon.id), {
                preserveScroll: true,
            });
        } else {
            post(route('admin.coupons.store'), {
                preserveScroll: true,
            });
        }
    };
    const title = `${coupon ? 'Update' : 'Add'} Coupon`;

    useEffect(() => {
        setData('start_date', startDate);
    }, [startDate]);

    useEffect(() => {
        setData('end_date', endDate);
    }, [endDate]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="capitalize">{title}</CardTitle>
                                <Button type="submit" disabled={processing}>
                                    {coupon ? 'Update' : 'Create'} Coupon
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="type">Coupon Type</Label>
                                    <Select value={data.type} onValueChange={(value) => setData('type', value)}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select discount type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Coupon Type</SelectLabel>
                                                <SelectItem value="percentage">Percentage</SelectItem>
                                                <SelectItem value="fixed">Fixed</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>

                                    <InputError className="mt-2" message={errors.type} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="code">Coupon Code</Label>
                                    <Input
                                        id="code"
                                        className="mt-1 block w-full"
                                        value={data.code}
                                        onChange={(e) => setData('code', e.target.value)}
                                        required
                                        placeholder="Coupon Code"
                                    />

                                    <InputError className="mt-2" message={errors.code} />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="discount">
                                        Coupon Discount ({data.type === 'percentage' ? 'Percentage Off' : 'Discount Amount'})
                                    </Label>
                                    <Input
                                        id="discount"
                                        className="mt-1 block w-full"
                                        value={data.discount}
                                        onChange={(e) => setData('discount', Number(e.target.value))}
                                        required
                                        placeholder="Coupon discount"
                                    />

                                    <InputError className="mt-2" message={errors.discount} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <div className="flex items-center gap-2">
                                        <Label htmlFor="usage_limit">Usage Limit</Label>
                                        <Tooltip>
                                            <TooltipTrigger>
                                                <Info size={16} className="text-blue-500" />
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <ul className="list-inside list-disc text-white">
                                                    <li>
                                                        Enter a number to restrict how many users can redeem the coupon (e.g., 50 means only 50 users
                                                        can
                                                    </li>
                                                    <li>Leave it empty or set to 0 for unlimited usage.</li>
                                                </ul>
                                            </TooltipContent>
                                        </Tooltip>
                                    </div>
                                    <Input
                                        id="usage_limit"
                                        type="number"
                                        className="mt-1 block w-full"
                                        value={data.usage_limit ?? 0}
                                        onChange={(e) => setData('usage_limit', Number(e.target.value))}
                                        required
                                        placeholder="Usage Limit"
                                    />

                                    <InputError className="mt-2" message={errors.usage_limit} />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="startDate">Start Date</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                data-empty={!startDate}
                                                className="data-[empty=true]:text-muted-foreground w-full justify-start text-left font-normal"
                                            >
                                                <CalendarIcon />
                                                {startDate ? format(startDate, 'PPP') : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar mode="single" selected={startDate} onSelect={setStartDate} />
                                        </PopoverContent>
                                    </Popover>

                                    <InputError className="mt-2" message={errors.start_date} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <div className="flex items-center gap-2">
                                        <Label htmlFor="endDate">End Date</Label>
                                        <Tooltip>
                                            <TooltipTrigger>
                                                <Info size={16} className="text-blue-500" />
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Select the date until which the coupon will remain valid.</p>
                                                <ul className="list-inside list-disc text-white">
                                                    <li>After this date, the coupon can no longer be used.</li>
                                                    <li>
                                                        Leave it empty or set to null for no expiration — the coupon will remain valid indefinitely.
                                                    </li>
                                                </ul>
                                            </TooltipContent>
                                        </Tooltip>
                                    </div>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                data-empty={!endDate}
                                                className="data-[empty=true]:text-muted-foreground w-full justify-start text-left font-normal"
                                            >
                                                <CalendarIcon />
                                                {endDate ? format(endDate, 'PPP') : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar mode="single" selected={endDate} onSelect={setEndDate} />
                                        </PopoverContent>
                                    </Popover>

                                    <InputError className="mt-2" message={errors.end_date} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
