<?php

namespace App\Services;

use App\Enums\ReferralRewardStatus;
use App\Models\Order;
use App\Models\ReferralReward;
use App\Models\User;
use App\Enums\OrderStatus;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ReferralService
{
    /**
     * Process referral reward when order is shipped
     */
    public function processReferralReward(Order $order): ?ReferralReward
    {
        // Check if order status is shipped
        if ($order->status !== OrderStatus::SHIPPED->value) {
            return null;
        }

        // Get the user who placed the order
        $referredUser = $order->user;

        // Check if user was referred by someone
        if (!$referredUser->referred_by) {
            return null;
        }

        // Check if reward already exists for this order
        if (ReferralReward::where('order_id', $order->id)->exists()) {
            return null;
        }

        $referrer = User::find($referredUser->referred_by);
        if (!$referrer) {
            return null;
        }

        return DB::transaction(function () use ($referrer, $referredUser, $order) {
            // Count successful referrals for this referrer
            $referralCount = ReferralReward::where('referrer_id', $referrer->id)->count() + 1;

            // Calculate reward amount
            $rewardAmount = ReferralReward::getRewardAmount($referralCount);

            // Calculate when reward becomes available (after return period)
            $availableAt = Carbon::now()->addDays(ReferralReward::getReturnPeriodDays());

            // Create referral reward
            $referralReward = ReferralReward::create([
                'referrer_id' => $referrer->id,
                'referred_user_id' => $referredUser->id,
                'order_id' => $order->id,
                'amount' => $rewardAmount,
                'status' => ReferralRewardStatus::LOCKED->value,
                'available_at' => $availableAt,
                'notes' => "Referral reward for order #{$order->number}"
            ]);

            Log::info("Referral reward created", [
                'reward_id' => $referralReward->id,
                'referrer_id' => $referrer->id,
                'referred_user_id' => $referredUser->id,
                'order_id' => $order->id,
                'amount' => $rewardAmount,
                'referral_number' => $referralCount
            ]);

            return $referralReward;
        });
    }

    /**
     * Unlock rewards that have passed the return period
     */
    public function unlockAvailableRewards(): int
    {
        $unlockedCount = 0;

        ReferralReward::readyToUnlock()->chunk(100, function ($rewards) use (&$unlockedCount) {
            foreach ($rewards as $reward) {
                $reward->update(['status' => ReferralRewardStatus::AVAILABLE->value]);
                $unlockedCount++;

                Log::info("Referral reward unlocked", [
                    'reward_id' => $reward->id,
                    'referrer_id' => $reward->referrer_id,
                    'amount' => $reward->amount
                ]);
            }
        });

        return $unlockedCount;
    }

    /**
     * Get referral statistics for a user
     */
    public function getReferralStats(User $user): array
    {
        $totalReferrals = $user->referrals()->count();

        $rewards = ReferralReward::where('referrer_id', $user->id);

        $totalEarned = $rewards->sum('amount');
        $availableBalance = $rewards->available()->sum('amount');
        $lockedBalance = $rewards->locked()->sum('amount');
        $withdrawnBalance = $rewards->withdrawn()->sum('amount');

        $pendingRewards = $rewards->locked()->count();
        $availableRewards = $rewards->available()->count();

        return [
            'total_referrals' => $totalReferrals,
            'successful_referrals' => $rewards->count(),
            'total_earned' => $totalEarned,
            'available_balance' => $availableBalance,
            'locked_balance' => $lockedBalance,
            'withdrawn_balance' => $withdrawnBalance,
            'pending_rewards' => $pendingRewards,
            'available_rewards' => $availableRewards,
        ];
    }

    /**
     * Get detailed referral history for a user
     */
    public function getReferralHistory(User $user, int $perPage = 15)
    {
        return ReferralReward::where('referrer_id', $user->id)
            ->with(['referredUser', 'order'])
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);
    }

    /**
     * Get list of users referred by a user with their order status
     */
    public function getReferredUsers(User $user, int $perPage = 15)
    {
        return $user->referrals()
            ->with([
                'orders' => function ($query) {
                    $query->latest()->limit(1);
                }
            ])
            ->withCount([
                'orders',
                'orders as completed_orders_count' => function ($query) {
                    $query->where('status', OrderStatus::DELIVERED->value);
                }
            ])
            ->paginate($perPage);
    }

    /**
     * Mark reward as withdrawn (for future withdrawal functionality)
     */
    public function markAsWithdrawn(ReferralReward $reward): bool
    {
        if ($reward->status !== ReferralRewardStatus::AVAILABLE->value) {
            return false;
        }

        return $reward->update([
            'status' => ReferralRewardStatus::AVAILABLE->value,
            'withdrawn_at' => now()
        ]);
    }
}
