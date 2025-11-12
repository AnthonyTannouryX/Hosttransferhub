<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\SubscriptionService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class SubscriptionController extends Controller
{
    protected SubscriptionService $subscriptionService;

    public function __construct()
    {
        $this->subscriptionService = new SubscriptionService();
    }

    /**
     * Get all available subscription plans
     */
    public function plans(): JsonResponse
    {
        try {
            $plans = $this->subscriptionService->getPlans();
            
            return response()->json([
                'success' => true,
                'data' => $plans,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get user's current subscription
     */
    public function current(): JsonResponse
    {
        try {
            $user = Auth::user();
            $subscription = $this->subscriptionService->getCurrentSubscription($user);
            
            return response()->json([
                'success' => true,
                'data' => $subscription,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Get user's monthly usage
     */
    public function usage(): JsonResponse
    {
        try {
            $user = Auth::user();
            $usage = $this->subscriptionService->getMonthlyUsage($user);
            
            return response()->json([
                'success' => true,
                'data' => $usage,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Subscribe to a plan
     */
    public function subscribe(Request $request): JsonResponse
    {
        try {
            $validator = \Validator::make($request->all(), [
                'plan_id' => 'required|string|exists:subscription_plans,id',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors(),
                ], 422);
            }

            $user = Auth::user();
            $subscription = $this->subscriptionService->subscribe($user, $request->plan_id);
            
            return response()->json([
                'success' => true,
                'message' => 'Successfully subscribed to plan',
                'data' => $subscription,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Cancel current subscription
     */
    public function cancel(): JsonResponse
    {
        try {
            $user = Auth::user();
            $this->subscriptionService->cancel($user);
            
            return response()->json([
                'success' => true,
                'message' => 'Subscription cancelled successfully',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }
}