import BrandSelect from '@/components/BrandSelect';
import WebLayout from '@/layouts/web-layout';
import { Brand } from '@/types/database';
import { Head } from '@inertiajs/react';

interface PageProps {
    brands: Brand[];
}
export default function Brands({ brands }: PageProps) {
    return (
        <WebLayout>
            <Head title="Select Brand" />

            <BrandSelect brands={brands} />
        </WebLayout>
    );
}
