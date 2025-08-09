<?php

namespace App\Console\Commands;

use App\Models\ReferralReward;
use App\Services\ReferralService;
use Illuminate\Console\Command;

class UnlockReferralRewards extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'referrals:unlock-rewards
                          {--dry-run : Show what would be unlocked without making changes}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Unlock referral rewards that have passed the return period';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $referralService = new ReferralService();

        $this->info('Checking for referral rewards to unlock...');

        if ($this->option('dry-run')) {
            $this->warn('DRY RUN MODE - No changes will be made');

            $readyToUnlock = ReferralReward::readyToUnlock()->count();

            if ($readyToUnlock > 0) {
                $this->info("Found {$readyToUnlock} rewards ready to unlock");

                $rewards = ReferralReward::readyToUnlock()
                    ->with(['referrer', 'referredUser'])
                    ->get();

                $this->table(
                    ['ID', 'Referrer', 'Amount', 'Available At', 'Days Overdue'],
                    $rewards->map(function ($reward) {
                        return [
                            $reward->id,
                            $reward->referrer->name,
                            '$' . number_format($reward->amount, 2),
                            $reward->available_at->format('Y-m-d H:i:s'),
                            $reward->available_at->diffInDays(now(), false)
                        ];
                    })
                );
            } else {
                $this->info('No rewards ready to unlock');
            }

            return self::SUCCESS;
        }

        $unlockedCount = $referralService->unlockAvailableRewards();

        if ($unlockedCount > 0) {
            $this->info("Successfully unlocked {$unlockedCount} referral rewards");
        } else {
            $this->info('No rewards were ready to unlock');
        }

        return self::SUCCESS;
    }
}
