import ErrorList from '@/components/error-list';
import InputError from '@/components/input-error';
import PaymentProcessor from '@/components/payment-processor';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import WebLayout from '@/layouts/web-layout';
import { SharedData } from '@/types';
import { Cart, UserAdress } from '@/types/database';
import { Head, useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import { FormEventHandler, useEffect, useMemo, useState } from 'react';

// types
interface DiscountCode {
    code: string;
    value: number;
}
type ShippingMethod = {
    value: string;
    label: string;
    cost: number;
};
type ShippingType = 'free' | 'express' | 'pickup';
interface FormData {
    cartIds: number[];
    total: number;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    shippingStreetAddress: string;
    shippingCountry: string;
    shippingCity: string;
    shippingState: string;
    shippingZipCode: string;
    useDifferentBillingAddress: boolean;
    billingStreetAddress: string;
    billingCountry: string;
    billingCity: string;
    billingState: string;
    billingZipCode: string;
    shippingMethod: ShippingType;
    paymentMethod: 'credit-card' | 'cash-on-delivery';
    cardholderName?: string;
    paymentIdentifier?: string; // This will store payment transaction ID
    cardNumber?: string;
    expirationDate?: string;
    cvc?: string;
    coupon: string | null;
}
interface PageProps {
    cartItems: Cart[];
    userAddress: UserAdress | null;
}

const shippingMethods = [
    {
        value: 'free',
        label: 'Free shipping',
        cost: 0,
    },
    {
        value: 'express',
        label: 'Express shipping',
        cost: 15,
    },
    // {
    //     value: 'pickup',
    //     label: 'Pick Up',
    //     cost: -21,
    // },
];

export default function ProductDetail({ cartItems: products, userAddress }: PageProps) {
    const { auth } = usePage<SharedData>().props;

    const [couponCode, setCouponCode] = useState<string>('');
    const [appliedDiscount, setAppliedDiscount] = useState<DiscountCode | null>(null);
    const [shippingMethod, setShippingMethod] = useState<ShippingMethod>(shippingMethods[0]);
    const [message, setMessage] = useState<string>('');
    const [messageType, setMessageType] = useState<'success' | 'error'>('error');
    const [paymentCompleted, setPaymentCompleted] = useState(false);
    // const [paymentData, setPaymentData] = useState<{
    //     paymentId?: string;
    //     transactionId?: string;
    // } | null>(null);

    const userName = auth.user ? auth.user.name.split(' ') : [];
    const { data, setData, post, errors, processing, reset } = useForm<Required<FormData>>({
        cartIds: products.map((item) => item.id),
        total: 0,
        firstName: userName.length > 0 ? userName[0] : '',
        lastName: userName.length > 1 ? userName[1] : '',
        phone: auth.user && auth.user.phone ? auth.user.phone : '',
        email: auth.user ? auth.user.email : '',
        shippingStreetAddress: userAddress ? userAddress.shipping_address : '',
        shippingCountry: userAddress ? userAddress.shipping_country : '',
        shippingCity: userAddress ? userAddress.shipping_city : '',
        shippingState: userAddress ? userAddress.shipping_state : '',
        shippingZipCode: userAddress ? userAddress.shipping_zip_code : '',
        useDifferentBillingAddress: false,
        billingStreetAddress: '',
        billingCountry: '',
        billingCity: '',
        billingState: '',
        billingZipCode: '',
        shippingMethod: 'free',
        paymentMethod: 'credit-card',
        cardholderName: '',
        paymentIdentifier: '',
        cardNumber: '',
        expirationDate: '',
        cvc: '',
        coupon: '',
    });

    // Calculate subtotal, discount, and total
    let subtotal = useMemo(() => products.reduce((sum, item) => sum + item.price * item.quantity, 0), [products]);
    subtotal += shippingMethod.cost;
    const discountAmount = appliedDiscount ? appliedDiscount.value : 0;
    const total = subtotal - discountAmount;

    useEffect(() => {
        setData('total', total);
    }, [total]);

    // Apply coupon code
    const applyCouponCode = async () => {
        if (!couponCode.trim()) {
            setMessage('Please enter a coupon code');
            setMessageType('error');
            return;
        }
        setMessage('');

        try {
            const response = await axios.post(route('coupon.apply'), {
                coupon_code: couponCode,
                total_amount: subtotal,
            });

            if (response.data.success && response.data.discount) {
                setAppliedDiscount({ code: response.data.coupon, value: Number(response.data.discount) });
                setData('coupon', couponCode);
            }
        } catch (error) {
            // @ts-expect-error error-handled
            if (error.response?.data) {
                // @ts-expect-error error-handled
                setMessage(error.response.data.message || 'Failed to validate coupon');
                setMessageType('error');
            } else {
                setMessage('Network error occurred');
                setMessageType('error');
            }
        }

        //  setMessage(errors.coupon_code || 'Failed to validate coupon');
        //                     setMessageType('error');

        // Example validation logic - in a real app, this would likely be an API call
        // if (discountCode === 'JenkinsWW') {
        //     setAppliedDiscount({ code: discountCode, value: 25.0 });
        // } else {
        //     // Handle invalid discount code
        //     alert('Invalid discount code');
        // }
    };

    // Remove applied discount
    const removeDiscount = () => {
        setAppliedDiscount(null);
        setCouponCode('');
    };

    // Handle form field changes
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { value, type } = e.target as HTMLInputElement;
        const name = e.target.name as keyof FormData;
        setData(name, type === 'checkbox' ? (e.target as HTMLInputElement).checked : value);
    };

    // Handle form submission
    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        // For cash on delivery, allow direct submission
        if (data.paymentMethod === 'cash-on-delivery') {
            post(route('checkout.store'), {
                preserveScroll: true,
                onSuccess: () => {
                    reset();
                },
            });
            return;
        }

        // For other payment methods, ensure payment is completed first
        if (!paymentCompleted) {
            alert('Please complete the payment first');
            return;
        }
        post(route('checkout.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
            },
        });
    };

    const handleShippingChange = (value: ShippingType) => {
        const method = shippingMethods.find((m) => m.value === value) as ShippingMethod;
        setShippingMethod(method);
        setData('shippingMethod', value);
    };

    // Add payment success handler
    const handlePaymentSuccess = (paymentResult: {
        paymentMethod: string;
        paymentId?: string;
        status: 'completed' | 'pending';
        transactionId?: string;
    }) => {
        setPaymentCompleted(true);
        // setPaymentData({
        //     paymentId: paymentResult.paymentId,
        //     transactionId: paymentResult.transactionId,
        // });

        // Update form data with payment identifier
        setData('paymentIdentifier', paymentResult.transactionId || paymentResult.paymentId || '');
    };

    // Add payment error handler
    const handlePaymentError = (error: string) => {
        alert(error); // You can replace this with a proper toast notification
    };

    return (
        <WebLayout>
            <Head title="Ceckout" />
            <section className="mx-auto max-w-7xl px-4 py-8 md:px-10">
                <ErrorList errors={errors} className="mb-4" />
                <form onSubmit={handleSubmit} className="flex flex-col gap-6 lg:flex-row">
                    {/* Left column - Customer Information */}
                    <div className="flex flex-1 flex-col gap-6">
                        {/* Contact Information */}
                        <div className="rounded-md border bg-white p-6">
                            <h2 className="mb-4 text-lg font-medium">Contact Information</h2>

                            <div className="mb-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="">
                                    <Label htmlFor="firstName" className="text-sm font-normal text-gray-500">
                                        First Name
                                    </Label>
                                    <Input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        placeholder="First Name"
                                        value={data.firstName}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.firstName} />
                                </div>
                                <div className="">
                                    <Label htmlFor="lastName" className="text-sm font-normal text-gray-500">
                                        Last Name
                                    </Label>
                                    <Input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        placeholder="Last Name"
                                        value={data.lastName}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.lastName} />
                                </div>
                            </div>

                            <div className="mb-3">
                                <Label htmlFor="phone" className="text-sm font-normal text-gray-500">
                                    Phone Number
                                </Label>
                                <Input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    placeholder="Phone Number"
                                    value={data.phone}
                                    onChange={handleInputChange}
                                    className="h-10"
                                />
                                <InputError className="mt-2" message={errors.phone} />
                            </div>

                            <div>
                                <Label htmlFor="email" className="text-sm font-normal text-gray-500">
                                    Email Address
                                </Label>
                                <Input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Your Email Address"
                                    value={data.email}
                                    onChange={handleInputChange}
                                    className="h-10"
                                    // disabled={auth.user ? true : false}
                                />
                                <InputError className="mt-2" message={errors.email} />
                            </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="rounded-md border bg-white p-6">
                            <h2 className="mb-4 text-lg font-medium">Shipping Address</h2>

                            <div className="mb-3">
                                <Label htmlFor="shippingStreetAddress" className="text-sm font-normal text-gray-500">
                                    Street Address <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    type="text"
                                    id="shippingStreetAddress"
                                    name="shippingStreetAddress"
                                    placeholder="Street Address"
                                    value={data.shippingStreetAddress}
                                    onChange={handleInputChange}
                                    className="h-10"
                                />
                                <InputError className="mt-2" message={errors.shippingStreetAddress} />
                            </div>

                            <div className="mb-3">
                                <Label htmlFor="shippingCountry" className="text-sm font-normal text-gray-500">
                                    Country
                                </Label>
                                <Input
                                    type="text"
                                    id="shippingCountry"
                                    name="shippingCountry"
                                    placeholder="Please write down your country"
                                    value={data.shippingCountry}
                                    onChange={handleInputChange}
                                    className="h-10"
                                />
                                <InputError className="mt-2" message={errors.shippingCountry} />
                            </div>

                            <div className="mb-3">
                                <Label htmlFor="shippingCity" className="text-sm font-normal text-gray-500">
                                    Town / City <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    type="text"
                                    id="shippingCity"
                                    name="shippingCity"
                                    placeholder="Town / City"
                                    value={data.shippingCity}
                                    onChange={handleInputChange}
                                    className="h-10"
                                />
                                <InputError className="mt-2" message={errors.shippingCity} />
                            </div>

                            <div className="mb-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div>
                                    <Label htmlFor="shippingState" className="text-sm font-normal text-gray-500">
                                        State
                                    </Label>
                                    <Input
                                        type="text"
                                        id="shippingState"
                                        name="shippingState"
                                        placeholder="State"
                                        value={data.shippingState}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.shippingState} />
                                </div>
                                <div>
                                    <Label htmlFor="shippingZipCode" className="text-sm font-normal text-gray-500">
                                        Zip Code
                                    </Label>
                                    <Input
                                        type="text"
                                        id="shippingZipCode"
                                        name="shippingZipCode"
                                        placeholder="Zip Code"
                                        value={data.shippingZipCode}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.shippingZipCode} />
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="differentBilling"
                                    name="useDifferentBillingAddress"
                                    checked={data.useDifferentBillingAddress}
                                    onCheckedChange={(value: boolean) => setData('useDifferentBillingAddress', value)}
                                />
                                <Label htmlFor="differentBilling" className="text-sm font-normal text-gray-600">
                                    Use a different billing address (optional)
                                </Label>
                            </div>
                        </div>

                        {/* Billing Address */}
                        {data.useDifferentBillingAddress && (
                            <div className="rounded-md border bg-white p-6">
                                <h2 className="mb-4 text-lg font-medium">Billing Address</h2>

                                <div className="mb-3">
                                    <Label htmlFor="billingStreetAddress" className="text-sm font-normal text-gray-500">
                                        Street Address
                                    </Label>
                                    <Input
                                        type="text"
                                        id="billingStreetAddress"
                                        name="billingStreetAddress"
                                        placeholder="Street Address"
                                        value={data.billingStreetAddress}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.billingStreetAddress} />
                                </div>

                                <div className="mb-3">
                                    <Label htmlFor="billingCountry" className="text-sm font-normal text-gray-500">
                                        Country
                                    </Label>
                                    <Input
                                        type="text"
                                        id="billingCountry"
                                        name="billingCountry"
                                        placeholder="Please write down your country"
                                        value={data.billingCountry}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.billingCountry} />
                                </div>

                                <div className="mb-3">
                                    <Label htmlFor="billingCity" className="text-sm font-normal text-gray-500">
                                        Town / City
                                    </Label>
                                    <Input
                                        type="text"
                                        id="billingCity"
                                        name="billingCity"
                                        placeholder="Town / City"
                                        value={data.billingCity}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.billingCity} />
                                </div>

                                <div className="mb-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div>
                                        <Label htmlFor="billingState" className="text-sm font-normal text-gray-500">
                                            State
                                        </Label>
                                        <Input
                                            type="text"
                                            id="billingState"
                                            name="billingState"
                                            placeholder="State"
                                            value={data.billingState}
                                            onChange={handleInputChange}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.billingState} />
                                    </div>
                                    <div>
                                        <Label htmlFor="billingZipCode" className="text-sm font-normal text-gray-500">
                                            Zip Code
                                        </Label>
                                        <Input
                                            type="text"
                                            id="billingZipCode"
                                            name="billingZipCode"
                                            placeholder="Zip Code"
                                            value={data.billingZipCode}
                                            onChange={handleInputChange}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.billingZipCode} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Payment Method */}
                        <PaymentProcessor
                            data={{
                                paymentMethod: data.paymentMethod,
                                cardholderName: data.cardholderName,
                                paymentIdentifier: data.paymentIdentifier,
                            }}
                            setData={(field, value) => setData(field, value)}
                            errors={{
                                paymentMethod: errors.paymentMethod,
                                cardholderName: errors.cardholderName,
                            }}
                            total={total}
                            processing={processing}
                            onPaymentSuccess={handlePaymentSuccess}
                            onPaymentError={handlePaymentError}
                        />

                        <Button
                            variant="theme-blue"
                            className="hidden w-full py-5 lg:inline-flex"
                            type="submit"
                            disabled={processing || (data.paymentMethod !== 'cash-on-delivery' && !paymentCompleted)}
                        >
                            {paymentCompleted && data.paymentMethod !== 'cash-on-delivery'
                                ? 'Place Order'
                                : data.paymentMethod === 'cash-on-delivery'
                                  ? 'Place Order'
                                  : 'Complete Payment First'}
                        </Button>
                    </div>

                    {/* Right column - Order Summary */}
                    <div className="w-full lg:max-w-md">
                        <div className="rounded-md border bg-white p-6">
                            <h2 className="mb-6 text-lg font-medium">Order summary</h2>

                            {/* Product list */}
                            <div className="mb-6 space-y-6">
                                {products.map((item) => {
                                    const productName = `${item.product.model?.name} (${item.product.design.name})`;
                                    const thumbnail =
                                        item.product.design.images.length > 1 ? item.product.design.images[1] : item.product.design.images[0];
                                    return (
                                        <div key={item.id} className="flex items-center">
                                            <div className="mr-4 h-20 w-20 flex-shrink-0">
                                                <img src={thumbnail} alt={productName} className="h-full w-full object-cover" />
                                            </div>

                                            <div className="flex-1">
                                                <div className="mb-1 flex justify-between">
                                                    <h3 className="font-medium">{productName}</h3>
                                                    <span>${Number(item.price).toFixed(2)}</span>
                                                </div>
                                                <div className="flex flex-wrap justify-between gap-2">
                                                    <p className="mb-2 text-sm text-gray-500">Color: {item.productColor.color.name}</p>
                                                    <p className="mb-2 text-sm text-gray-500">Quantity: {item.quantity}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Discount code input */}
                            <div className="mb-6">
                                <div className="flex gap-2">
                                    <Input
                                        type="text"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                        placeholder="Input"
                                        className="h-10 flex-1 rounded-l-md border p-2"
                                        disabled={!!appliedDiscount}
                                    />
                                    <Button type="button" variant="theme-blue" onClick={applyCouponCode} disabled={!!appliedDiscount}>
                                        Apply
                                    </Button>
                                </div>
                                {messageType === 'error' && <InputError className="mt-2" message={message} />}
                            </div>

                            {/* Applied discount */}
                            {appliedDiscount && (
                                <div className="mb-4 flex items-center justify-between text-sm">
                                    <div className="flex items-center">
                                        <span className="mr-2">🎟️</span>
                                        <span>{appliedDiscount.code}</span>
                                    </div>
                                    <button type="button" onClick={removeDiscount} className="text-green-500 hover:underline">
                                        -${appliedDiscount.value.toFixed(2)} (Remove)
                                    </button>
                                </div>
                            )}

                            {/* Summary calculation */}
                            <div className="mt-4 border-t pt-4">
                                {/* Shipping Options */}
                                <span className="mb-1 block">Shipping</span>
                                <RadioGroup value={shippingMethod.value} onValueChange={handleShippingChange}>
                                    {shippingMethods.map((item) => (
                                        <div key={item.value} className="flex items-center justify-between rounded-md border p-3">
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value={item.value} id={item.value} />
                                                <Label htmlFor={item.value}>{item.label}</Label>
                                            </div>
                                            <span className="text-gray-500">${item.cost.toFixed(2)}</span>
                                        </div>
                                    ))}
                                </RadioGroup>
                                {/* <div className="mb-2 flex justify-between pb-2 text-sm">
                                    <span>{trans('website.shipping')}</span>
                                    <span className="font-medium">{trans('website.free')}</span>
                                </div> */}

                                <div className="mt-3 flex justify-between border-t pt-3 text-sm">
                                    <span>Subtotal</span>
                                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                                </div>

                                <div className="mt-4 flex justify-between border-t pt-2 font-medium">
                                    <span>Total</span>
                                    <span className="font-medium">${total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <Button
                            variant="theme-blue"
                            className="mt-5 w-full py-5 lg:hidden"
                            type="submit"
                            disabled={processing || (data.paymentMethod !== 'cash-on-delivery' && !paymentCompleted)}
                        >
                            {paymentCompleted && data.paymentMethod !== 'cash-on-delivery'
                                ? 'Place Order'
                                : data.paymentMethod === 'cash-on-delivery'
                                  ? 'Place Order'
                                  : 'Complete Payment First'}
                        </Button>
                    </div>
                </form>
            </section>
        </WebLayout>
    );
}
