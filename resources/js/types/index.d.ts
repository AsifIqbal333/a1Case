import { LucideIcon } from 'lucide-react';
import type { Config } from 'ziggy-js';
import { Brand, ChartData } from './database';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    cartItemsCount: number;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    avatar?: string;
    email_verified_at: string | null;
    blocked_at: string | null;
    created_at: string;
    updated_at: string;
    referral_code: string;
    referred_by: number | null;
    [key: string]: unknown; // This allows for additional properties...
}

export interface BrandPage extends SharedData {
    brands: Brand[];
}
export interface DesignPage extends SharedData {
    designs: Design[];
}
export interface ColorPage extends SharedData {
    colors: Color[];
}

export type NestedErrors = Record<string, string>;
export type OrderStatus = 'pending' | 'processing' | 'dispatched' | 'shipped' | 'delivered' | 'cancelled';

interface ChartProps {
    heading: string;
    description: string;
    label: string;
    color?: string;
    chartData: ChartData[];
}
