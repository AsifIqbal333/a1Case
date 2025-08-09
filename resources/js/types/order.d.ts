import { OrderStatus, User } from '@/types';
import { Coupon } from './database';

export interface Product {
    id: number;
    brand: string;
    model: string;
    design: string;
    active: boolean;
}

export interface ProductColor {
    id: number;
    product_id: number;
    color_id: number;
    name: string;
    price: string;
    sku: string;
    stock: number;
    active: boolean;
    created_at: string;
    updated_at: string;
}

export interface OrderProduct {
    id: number;
    order_id: number;
    product_id: number;
    color_id: number;
    quantity: number;
    product: Product;
    color: ProductColor;
}

export interface OrderAddress {
    address: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
}
export interface OrderLog {
    id: number;
    order_id: number;
    status: OrderStatus;
    description: string | null;
    created_at: string;
    updated_at: string;
}

export interface Order {
    id: number;
    uuid: string;
    user_id: number;
    number: string;
    tracking_number: string;
    total_price: number;
    status: OrderStatus;
    payment_method: string;
    payment_identifier?: string;
    shipping_method: string;
    created_at: string;
    updated_at: string;
    coupon_id: string | null;
    user: User;
    products: OrderProduct[];
    logs: OrderLog[];
    shipping: OrderAddress;
    billing?: OrderAddress;
    coupon?: Coupon;
}
