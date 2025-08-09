import FooterSection from '@/components/FooterSection';
import LogoBar from '@/components/LogoBar';
import NavBar from '@/components/NavBar';
import TopBar from '@/components/TopBar';
import { type ReactNode } from 'react';

interface LayoutProps {
    children: ReactNode;
}

export default ({ children }: LayoutProps) => (
    <div className="min-h-screen bg-[#FDFDFC]">
        <TopBar />
        <LogoBar />
        <NavBar />
        <main>{children}</main>
        <FooterSection />
    </div>
);
