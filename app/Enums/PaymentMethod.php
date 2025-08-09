<?php

namespace App\Enums;

enum PaymentMethod: string
{
    case CARD = "card";
    case PAYPAL = "paypal";
    case CASH = "cash-on-delivery";

}
