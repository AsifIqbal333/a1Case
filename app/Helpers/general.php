<?php

use App\Enums\UserRole;
use App\Models\Setting;

if (!function_exists('settings')) {
    function settings($key)
    {
        $settings = cache()->remember('settings', 3600, fn() => Setting::select(['key', 'value'])->get()->keyBy('key'));

        return isset($settings[$key]) ? $settings[$key]?->value : null;
    }
}

if (!function_exists('route_name')) {
    function route_name($role_id = null)
    {
        if (!$role_id) {
            $role_id = auth()->user()->role_id;
        }

        return match ($role_id) {
            UserRole::ADMIN->value => 'admin.',
            UserRole::CUSTOMER->value => '',
        };
    }
}

if (!function_exists('redirect_after_login')) {
    function redirect_after_login($role_id = null)
    {
        if (!$role_id) {
            $role_id = auth()->user()->role_id;
        }

        return match ($role_id) {
            UserRole::ADMIN->value => 'admin.dashboard',
            UserRole::CUSTOMER->value => 'orders.index',
        };
    }
}

if (!function_exists('view_root')) {
    function view_root($role_id = null)
    {
        if (!$role_id) {
            $role_id = auth()->user()->role_id;
        }

        return match ($role_id) {
            UserRole::ADMIN->value => 'admin',
            UserRole::CUSTOMER->value => 'user',
        };
    }
}

