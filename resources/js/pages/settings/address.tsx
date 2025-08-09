import { type BreadcrumbItem } from '@/types';
import { Transition } from '@headlessui/react';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

import HeadingSmall from '@/components/heading-small';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Profile settings',
        href: '/settings/profile',
    },
];

type AddressForm = {
    shipping_address: string | null;
    shipping_city: string | null;
    shipping_state: string | null;
    shipping_zip_code: string | null;
    shipping_country: string | null;
};

export default function UserAddress({ userAddress }: { userAddress?: AddressForm }) {
    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm<Required<AddressForm>>({
        shipping_address: userAddress ? userAddress.shipping_address : '',
        shipping_city: userAddress ? userAddress.shipping_city : '',
        shipping_state: userAddress ? userAddress.shipping_state : '',
        shipping_zip_code: userAddress ? userAddress.shipping_zip_code : '',
        shipping_country: userAddress ? userAddress.shipping_country : '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        patch(route('address.update'), {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Shipping Address" />

            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall title="Shipping address" description="Update your shipping address to prefill on your order checkout" />

                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid gap-2">
                            <Label htmlFor="shipping_address">Address</Label>
                            <Input
                                id="shipping_address"
                                className="mt-1 block w-full"
                                value={data.shipping_address!}
                                onChange={(e) => setData('shipping_address', e.target.value)}
                                required
                                autoComplete="shipping_address"
                                placeholder="Address"
                            />

                            <InputError className="mt-2" message={errors.shipping_address} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="shipping_city">City</Label>
                            <Input
                                id="shipping_city"
                                className="mt-1 block w-full"
                                value={data.shipping_city!}
                                onChange={(e) => setData('shipping_city', e.target.value)}
                                required
                                autoComplete="shipping_city"
                                placeholder="City"
                            />

                            <InputError className="mt-2" message={errors.shipping_city} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="shipping_state">State</Label>
                            <Input
                                id="shipping_state"
                                className="mt-1 block w-full"
                                value={data.shipping_state!}
                                onChange={(e) => setData('shipping_state', e.target.value)}
                                required
                                autoComplete="shipping_state"
                                placeholder="State"
                            />

                            <InputError className="mt-2" message={errors.shipping_state} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="shipping_zip_code">Zip code</Label>
                            <Input
                                id="shipping_zip_code"
                                className="mt-1 block w-full"
                                value={data.shipping_zip_code!}
                                onChange={(e) => setData('shipping_zip_code', e.target.value)}
                                required
                                autoComplete="shipping_zip_code"
                                placeholder="Zip code"
                            />

                            <InputError className="mt-2" message={errors.shipping_zip_code} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="shipping_country">Country</Label>
                            <Input
                                id="shipping_country"
                                className="mt-1 block w-full"
                                value={data.shipping_country!}
                                onChange={(e) => setData('shipping_country', e.target.value)}
                                required
                                autoComplete="shipping_country"
                                placeholder="Country"
                            />

                            <InputError className="mt-2" message={errors.shipping_country} />
                        </div>

                        <div className="flex items-center gap-4">
                            <Button disabled={processing}>Save</Button>

                            <Transition
                                show={recentlySuccessful}
                                enter="transition ease-in-out"
                                enterFrom="opacity-0"
                                leave="transition ease-in-out"
                                leaveTo="opacity-0"
                            >
                                <p className="text-sm text-neutral-600">Saved</p>
                            </Transition>
                        </div>
                    </form>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
