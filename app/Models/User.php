<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use App\Enums\ReferralRewardStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Str;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['role_id', 'name', 'email', 'phone', 'password', 'blocked_at', 'referral_code', 'referred_by'];


    /**
     * Will generate unique 5 digit referral code and save.
     */
    protected static function booted()
    {
        static::creating(function ($user) {
            // Keep generating until we get a unique one
            do {
                $referralCode = Str::upper(Str::random(5));
            } while (User::where('referral_code', $referralCode)->exists());

            $user->referral_code = $referralCode;
        });
    }

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'blocked_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function address(): HasOne
    {
        return $this->hasOne(UserAddress::class);
    }

    public function carts(): HasMany
    {
        return $this->hasMany(Cart::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    // The user who referred this user
    public function referrer()
    {
        return $this->belongsTo(User::class, 'referred_by');
    }

    // The users referred by this user
    public function referrals()
    {
        return $this->hasMany(User::class, 'referred_by');
    }

    // Referral rewards earned by this user (as referrer)
    public function referralRewards(): HasMany
    {
        return $this->hasMany(ReferralReward::class, 'referrer_id');
    }

    // Referral rewards generated from this user's orders (as referred user)
    public function generatedRewards(): HasMany
    {
        return $this->hasMany(ReferralReward::class, 'referred_user_id');
    }

    /**
     * Get available referral balance
     */
    public function getAvailableReferralBalanceAttribute(): float
    {
        return $this->referralRewards()
            ->where('status', ReferralRewardStatus::AVAILABLE->value)
            ->sum('amount');
    }

    /**
     * Get locked referral balance
     */
    public function getLockedReferralBalanceAttribute(): float
    {
        return $this->referralRewards()
            ->where('status', ReferralRewardStatus::LOCKED->value)
            ->sum('amount');
    }

    /**
     * Get total referral earnings
     */
    public function getTotalReferralEarningsAttribute(): float
    {
        return $this->referralRewards()->sum('amount');
    }

    /**
     * Check if user was referred
     */
    public function wasReferred(): bool
    {
        return !is_null($this->referred_by);
    }

    /**
     * Get successful referrals count (referrals that generated rewards)
     */
    public function getSuccessfulReferralsCountAttribute(): int
    {
        return $this->referralRewards()->count();
    }

}
