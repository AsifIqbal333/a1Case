import { NestedErrors } from '@/types';
import { Coupon, CouponType } from '@/types/database';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function getNestedError<T extends NestedErrors>(errors: T, field: string, index: number | string, subfield?: string): string | undefined {
    const key = subfield !== undefined ? `${field}.${index}.${subfield}` : `${field}.${index}`;

    return errors[key];
}

export const getFileTypeFromUrl = (url: string): 'image' | 'video' | 'document' | 'other' => {
    const extension = url.split('.').pop()?.toLowerCase() || '';

    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg', 'ico'];
    const videoExtensions = ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm', 'mkv', '3gp', 'ogv'];
    const documentExtensions = ['pdf', 'doc', 'docx', 'txt', 'rtf', 'odt', 'xls', 'xlsx', 'ppt', 'pptx'];

    if (imageExtensions.includes(extension)) return 'image';
    if (videoExtensions.includes(extension)) return 'video';
    if (documentExtensions.includes(extension)) return 'document';

    return 'other';
};

export const getCouponType = (value: number, type: CouponType) => {
    return type === 'fixed' ? `$${value}` : `${value}%`;
};

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

export const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

export const calculateShipping = (shippingMethod: string): number => {
    // This could be dynamic based on shipping method
    return shippingMethod === 'express' ? 15 : 0;
};

export const calculateDiscount = (coupon: Coupon, subtotal: number): number => {
    if (coupon.type === 'fixed') {
        return coupon.discount;
    }

    return subtotal * (coupon.discount / 100);
};
