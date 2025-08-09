<?php

namespace App\Http\Controllers;

use App\Services\ReferralService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReferralController extends Controller
{
    public function __construct(private ReferralService $referralService)
    {
    }

    /**
     * Show referral dashboard
     */
    public function index()
    {
        $user = auth()->user();
        $stats = $this->referralService->getReferralStats($user);

        // Get recent rewards
        $recentRewards = $this->referralService->getReferralHistory($user, 10);

        // Get recent referrals
        $recentReferrals = $this->referralService->getReferredUsers($user, 10);
        dd($recentReferrals->first());
        return Inertia::render('customer/referrals/index', [
            'stats' => $stats,
            'recentRewards' => $recentRewards,
            'recentReferrals' => $recentReferrals,
            'referralCode' => $user->referral_code,
            'referralLink' => url('/register?ref=' . $user->referral_code),
        ]);
    }

    /**
     * Show referral rewards history
     */
    public function rewards(Request $request)
    {
        $user = auth()->user();
        $rewards = $this->referralService->getReferralHistory($user, 15);
        $stats = $this->referralService->getReferralStats($user);

        return Inertia::render('customer/referrals/rewards', [
            'rewards' => $rewards,
            'stats' => $stats,
        ]);
    }

    /**
     * Show referred users
     */
    public function referrals(Request $request)
    {
        $user = auth()->user();
        $referrals = $this->referralService->getReferredUsers($user, 15);
        $stats = $this->referralService->getReferralStats($user);

        return Inertia::render('customer/referrals/referrals', [
            'referrals' => $referrals,
            'stats' => $stats,
        ]);
    }
}
