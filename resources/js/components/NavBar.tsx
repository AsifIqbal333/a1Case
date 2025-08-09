import { cn } from '@/lib/utils';
import { Link, usePage } from '@inertiajs/react';

export const NavMenu = () => {
    const page = usePage();
    // @ts-expect-error ziggy-types-not-included
    const currentRoute = page.props.ziggy.location;
    // font-poppins rounded bg-amber-500 px-3 py-2 text-white transition hover:bg-amber-500 hover:text-white md:rounded-none md:border-b-2 md:border-amber-500 md:bg-transparent md:px-0 md:py-0 md:pb-1 md:text-amber-500 md:hover:bg-transparent md:hover:text-amber-500
    return (
        <nav className="flex flex-col gap-2 text-sm font-medium md:flex-row md:gap-6">
            <Link
                href={route('homepage')}
                className={cn(
                    'font-poppins rounded px-3 py-2 text-gray-700 transition hover:bg-amber-500 hover:text-white md:px-0 md:py-0 md:hover:border-b-2 md:hover:border-amber-500 md:hover:bg-transparent md:hover:text-amber-500',
                    currentRoute === route('homepage') &&
                        'text-white md:rounded-none md:border-b-2 md:border-amber-500 md:px-0 md:py-0 md:pb-1 md:text-amber-500',
                )}
            >
                HOME
            </Link>
            <Link
                href={route('brands.index')}
                className={cn(
                    'font-poppins rounded px-3 py-2 text-gray-700 transition hover:bg-amber-500 hover:text-white md:px-0 md:py-0 md:hover:border-b-2 md:hover:border-amber-500 md:hover:bg-transparent md:hover:text-amber-500',
                    currentRoute === route('brands.index') &&
                        'text-white md:rounded-none md:border-b-2 md:border-amber-500 md:px-0 md:py-0 md:pb-1 md:text-amber-500',
                )}
            >
                CASES
            </Link>
            <Link
                href="/whats-included"
                className="font-poppins rounded px-3 py-2 text-gray-700 transition hover:bg-amber-500 hover:text-white md:px-0 md:py-0 md:hover:border-b-2 md:hover:border-amber-500 md:hover:bg-transparent md:hover:text-amber-500"
            >
                WHAT'S INCLUDED
            </Link>
            <Link
                href={route('contact.index')}
                className="font-poppins rounded px-3 py-2 text-gray-700 transition hover:bg-amber-500 hover:text-white md:px-0 md:py-0 md:hover:border-b-2 md:hover:border-amber-500 md:hover:bg-transparent md:hover:text-amber-500"
            >
                CONTACT US
            </Link>
        </nav>
    );
};

const NavBar = () => {
    return (
        <div className="hidden items-center justify-center border-y-1 border-gray-200 bg-white px-4 py-[20px] md:flex">
            <NavMenu />
        </div>
    );
};

export default NavBar;
