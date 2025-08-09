<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use Illuminate\Support\Str;

class GenerateReferralCodes extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'users:generate-referral-codes';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Generate referral codes for users who do not have one';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $users = User::whereNull('referral_code')->get();

        if ($users->isEmpty()) {
            $this->info('All users already have referral codes.');
            return;
        }

        $this->info("Generating referral codes for {$users->count()} user(s)...");

        foreach ($users as $user) {
            do {
                $code = Str::upper(Str::random(5));
            } while (User::where('referral_code', $code)->exists());

            $user->referral_code = $code;
            $user->save();

            $this->line("User ID {$user->id}: Referral Code '{$code}' assigned.");
        }

        $this->info('Referral code generation complete.');
    }
}
