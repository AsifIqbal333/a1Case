import { SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Menu, Search, ShoppingCart, User } from 'lucide-react';
import { NavMenu } from './NavBar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

const LogoBar = () => {
    const { cartItemsCount } = usePage<SharedData>().props;

    return (
        <div className="flex items-center justify-between bg-white py-[10px] pr-[20px] pl-[10px]">
            {/* Proudly Made In + Flag */}
            <div className="items-left flex flex-col p-[10px] md:min-w-[225px]">
                <span className="font-fira mb-1 text-sm font-medium text-gray-700">Proudly Made In</span>
                {/* Use video if possible, fallback to image */}
                <video autoPlay muted loop playsInline preload="auto" width={75} className="object-cover" poster="/images/flag-poster.png">
                    <source src="/videos/flag.mp4" type="video/mp4" />
                    <img src="/images/flag.png" alt="USA Flag" className="h-6 w-10 border object-cover" />
                </video>
            </div>
            {/* Logo and Slogan */}
            <div className="flex flex-1 flex-col items-center p-[10px]">
                <Link href={route('homepage')}>
                    <img src="/images/logo.png" alt="A1 Case Store Logo" className="mx-auto w-full object-contain" style={{ maxWidth: 205 }} />
                </Link>
                <span className="font-fira mt-1 text-[20px] font-medium text-black">Top Notch or Nothing!</span>
            </div>
            {/* Sign in, Search, Cart */}
            <div className="flex items-center justify-end gap-4 p-[10px] text-gray-900 md:min-w-[300px]">
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="p-0">
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="bg-white px-6 pt-10 pb-6 [&>button:first-of-type]:text-gray-700">
                            <NavMenu />
                        </SheetContent>
                    </Sheet>
                </div>
                <Link href={route('login')} className="flex items-center gap-1 text-sm text-gray-700">
                    <span className="hidden md:block">Sign in</span>
                    <User className="h-6 w-6" />
                </Link>
                <div className="relative flex hidden items-center md:block">
                    <Input type="text" placeholder="Search for Case...." className="h-8 w-50 border-gray-200 pr-8 text-sm" />
                    <Button
                        type="button"
                        size="icon"
                        className="absolute top-1/2 right-0 h-7 w-7 -translate-y-1/2 bg-gray-900 p-0 text-white hover:bg-gray-700"
                    >
                        <Search className="h-4 w-4" />
                    </Button>
                </div>
                <Link href={route('cart.index')} className="relative">
                    <ShoppingCart className="h-6 w-6 text-gray-700" />
                    <span className="absolute -top-2 -right-2 rounded-full bg-red-500 px-1 text-xs text-white">{cartItemsCount}</span>
                </Link>
            </div>
        </div>
    );
};

export default LogoBar;
