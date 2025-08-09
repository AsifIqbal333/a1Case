import BrandSelect from '@/components/BrandSelect';
import HeroCarousel from '@/components/HeroCarousel';
import LineupSection from '@/components/LineupSection';
import NewsletterSection from '@/components/NewsletterSection';
import TechnologiesSection from '@/components/TechnologiesSection';
import WebLayout from '@/layouts/web-layout';
import { Brand, Design, Technology } from '@/types/database';
import { Head } from '@inertiajs/react';

interface PageProps {
    brands: Brand[];
    designs: Design[];
    technologyVideos: Technology[];
}
export default function HomePage({ brands, designs, technologyVideos }: PageProps) {
    return (
        <WebLayout>
            <Head title="Homepage" />

            <HeroCarousel />
            <BrandSelect brands={brands} />
            <LineupSection designs={designs} />
            <TechnologiesSection videos={technologyVideos} />
            <NewsletterSection />
        </WebLayout>
    );
}
