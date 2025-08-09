import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { ADMIN, CUSTOMER } from '@/constants/role';
import { SharedData, type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    CalendarSync,
    Cpu,
    LayoutGrid,
    ListOrdered,
    MessageCircle,
    Palette,
    Ratio,
    RectangleVertical,
    Settings,
    TabletSmartphone,
    Ticket,
    UserRoundPen,
    Users,
} from 'lucide-react';
import AppLogo from './app-logo';

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    let mainNavItems: NavItem[] = [];

    if (auth.user.role_id == ADMIN) {
        mainNavItems = [
            {
                title: 'Dashboard',
                href: '/admin/dashboard',
                icon: LayoutGrid,
            },
            {
                title: 'Brands',
                href: '/admin/brands',
                icon: TabletSmartphone,
            },
            {
                title: 'Case Designs',
                href: '/admin/designs',
                icon: RectangleVertical,
            },
            {
                title: 'Case Colors',
                href: '/admin/colors',
                icon: Palette,
            },
            {
                title: 'Products',
                href: '/admin/products',
                icon: Ratio,
            },
            {
                title: 'Technology',
                href: '/admin/technologies',
                icon: Cpu,
            },
            {
                title: 'Orders',
                href: '/admin/orders',
                icon: ListOrdered,
            },
            {
                title: 'Coupons',
                href: '/admin/coupons',
                icon: Ticket,
            },
            {
                title: 'Customers',
                href: '/admin/customers',
                icon: Users,
            },
            {
                title: 'Contact Queries',
                href: '/admin/contact-queries',
                icon: MessageCircle,
            },
            {
                title: 'Settings',
                href: '/admin/settings',
                icon: Settings,
            },
            {
                title: 'My Account',
                href: '/settings/profile',
                icon: UserRoundPen,
            },
        ];
    } else if (auth.user.role_id == CUSTOMER) {
        mainNavItems = [
            {
                title: 'Orders',
                href: '/orders',
                icon: ListOrdered,
            },
            {
                title: 'Referrals',
                href: '/referrals',
                icon: CalendarSync,
            },
        ];
    }

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
