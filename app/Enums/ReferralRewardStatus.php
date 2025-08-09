<?php

namespace App\Enums;

enum ReferralRewardStatus: string
{
    case LOCKED = 'locked';
    case AVAILABLE = 'available';
    case WITHDRAWN = 'withdrawn';
}
