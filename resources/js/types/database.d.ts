import { User } from '@/types';
import { Order } from '@/types/order';

export type User = User & {
    orders_count: number | null;
};

export interface Attachment {
    id: number;
    filename: string;
    original_name: string;
    file_path: string;
    file_type: string;
    mime_type: string;
    file_size: number;
}

export interface BrandModel {
    id: number;
    name: string;
    slug: string;
    brandId: number;
    active: boolean;
    brand?: Model;
}
export interface Model {
    id: number;
    name: string;
    slug: string;
}
export interface Brand {
    id: number;
    slug: string;
    name: string;
    active: boolean;
    image: string;
    models: BrandModel[];
}
export interface DesignFeature {
    id: number;
    type: 'scale' | 'boolean';
    name: string;
    leftLabel: string;
    rightLabel: string;
    value: number | null;
    booleanValue: boolean;
}
export interface Design {
    id: number;
    slug: string;
    name: string;
    active: boolean;
    images: string[];
    features: DesignFeature[];
}

export interface Color {
    id: number;
    name: string;
    code: string;
    active: boolean;
}

export interface ProductColor {
    id: null;
    colorId: number;
    color: Color;
    sku: string;
    stock: number;
    price: number;
    active: boolean;
}

export interface Product {
    id: number;
    brandId: number;
    brand?: Brand;
    modelId: number;
    model?: Model;
    designId: number;
    design: Design;
    colors: ProductColor[];
    description: string;
    stock: number;
    active: boolean;
}

export interface ChartData {
    key: string;
    value: number;
}

export interface Technology {
    alt: string;
    type: string;
    url: string;
}

export type CouponType = 'percentage' | 'fixed';
export interface Coupon {
    id: number;
    type: CouponType;
    code: string;
    name: string;
    discount: number;
    formatted_discount: string;
    usageLimit: number;
    usage: number;
    active: boolean;
    start_date: string;
    end_date: string;
}

export interface UserAdress {
    id: number;
    user_id: number;
    shipping_address: string;
    shipping_city: string;
    shipping_state: string;
    shipping_zip_code: string;
    shipping_country: string;
}

export interface Cart {
    id: number;
    product: Product;
    quantity: number;
    price: number;
    productColor: ProductColor;
}

export interface ConatactQuery {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    read_at: string | null;
    created_at: string;
    files: Attachment[];
}

export interface ReferralReward {
    id: number;
    uuid: string;
    referrer_id: number;
    referred_user_id: number;
    order_id: number;
    amount: number;
    status: string;
    available_at: string;
    withdrawn_at: string;
    notes: string | null;
    created_at: string;
    updated_at: string;
    referrer: User;
    referredUser: User;
    order: Order;
}
