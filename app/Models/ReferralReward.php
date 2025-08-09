<?php

namespace App\Models;

use App\Enums\ReferralRewardStatus;
use App\Traits\Uuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ReferralReward extends Model
{
    use HasFactory, Uuid;

    protected $fillable = ['uuid', 'referrer_id', 'referred_user_id', 'order_id', 'amount', 'status', 'available_at', 'withdrawn_at', 'notes'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            // 'amount' => 'decimal:2',
            'available_at' => 'datetime',
            'withdrawn_at' => 'datetime',
            'created_at' => 'datetime',
        ];
    }

    // Reward amounts
    public const FIRST_TWO_REFERRALS_AMOUNT = 50.00;
    public const SUBSEQUENT_REFERRALS_AMOUNT = 25.00;

    // Return period in days
    public const RETURN_PERIOD_DAYS = 30;

    public function referrer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'referrer_id');
    }

    public function referredUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'referred_user_id');
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    /**
     * Check if reward is available for withdrawal
     */
    public function isAvailableForWithdrawal(): bool
    {
        return $this->status === ReferralRewardStatus::AVAILABLE->value &&
            $this->available_at &&
            $this->available_at <= now();
    }

    /**
     * Check if reward is still in return period
     */
    public function isInReturnPeriod(): bool
    {
        return $this->status === ReferralRewardStatus::LOCKED &&
            $this->available_at &&
            $this->available_at > now();
    }

    /**
     * Get reward amount based on referral number
     */
    public static function getRewardAmount(int $referralNumber): float
    {
        return $referralNumber <= 2 ? self::FIRST_TWO_REFERRALS_AMOUNT : self::SUBSEQUENT_REFERRALS_AMOUNT;
    }

    /**
     * Get return periods of days for rewards
     */
    public static function getReturnPeriodDays(): int
    {
        $returnWindows = settings('return_window') ?? 30;
        $gracePeriods = settings('grace_period') ?? 3;

        return $returnWindows + $gracePeriods;
    }

    /**
     * Scope for available rewards
     */
    public function scopeAvailable($query)
    {
        return $query->where('status', ReferralRewardStatus::AVAILABLE->value);
    }

    /**
     * Scope for locked rewards
     */
    public function scopeLocked($query)
    {
        return $query->where('status', ReferralRewardStatus::LOCKED->value);
    }

    /**
     * Scope for withdrawn rewards
     */
    public function scopeWithdrawn($query)
    {
        return $query->where('status', ReferralRewardStatus::WITHDRAWN->value);
    }

    /**
     * Scope for rewards ready to be unlocked
     */
    public function scopeReadyToUnlock($query)
    {
        return $query->where('status', ReferralRewardStatus::LOCKED->value)
            ->where('available_at', '<=', now());
    }
}
