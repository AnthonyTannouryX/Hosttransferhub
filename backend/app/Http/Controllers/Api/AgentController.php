<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\AgentService;
use App\Services\WalletService;
use App\Repositories\AgentRepository;
use App\Repositories\WalletRepository;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class AgentController extends Controller
{
    protected AgentService $agentService;

    public function __construct()
    {
        $walletService = new WalletService(new WalletRepository());
        $this->agentService = new AgentService(new AgentRepository(), $walletService);
    }

    /**
     * Get agent stores
     */
    public function stores(): JsonResponse
    {
        try {
            $user = Auth::user();
            $stores = $this->agentService->getAgentStores($user);
            
            return response()->json([
                'success' => true,
                'data' => $stores,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Create agent store
     */
    public function createStore(Request $request): JsonResponse
    {
        try {
            $validator = Validator::make($request->all(), [
                'name' => 'required|string|max:100',
                'location' => 'required|string|max:255',
                'country' => 'required|string|size:3',
                'phone' => 'nullable|string|max:20',
                'email' => 'nullable|email|max:100',
                'commission_rates' => 'nullable|array',
                'is_active' => 'nullable|boolean',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors(),
                ], 422);
            }

            $user = Auth::user();
            $store = $this->agentService->createAgentStore($user, $request->all());
            
            return response()->json([
                'success' => true,
                'message' => 'Agent store created successfully',
                'data' => $store,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }


    /**
     * Process cash-in operation
     */
    public function cashIn(Request $request): JsonResponse
    {
        try {
            $validator = Validator::make($request->all(), [
                'store_id' => 'required|string|exists:agent_stores,id',
                'customer_id' => 'required|string|exists:users,id',
                'amount' => 'required|numeric|min:0.01|max:10000',
                'currency' => 'required|string|size:3',
                'metadata' => 'nullable|array',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors(),
                ], 422);
            }

            $store = $this->agentService->getAgentStoreById($request->store_id);
            
            if (!$store) {
                return response()->json([
                    'success' => false,
                    'message' => 'Agent store not found',
                ], 404);
            }

            // Check if store belongs to user
            if ($store->user_id !== Auth::id()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized',
                ], 403);
            }

            $customer = \App\Models\User::findOrFail($request->customer_id);
            $result = $this->agentService->processCashIn(
                $store,
                $customer,
                $request->amount,
                $request->currency,
                $request->metadata ?? []
            );
            
            return response()->json([
                'success' => true,
                'message' => 'Cash-in processed successfully',
                'data' => $result,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Process cash-out operation
     */
    public function cashOut(Request $request): JsonResponse
    {
        try {
            $validator = Validator::make($request->all(), [
                'store_id' => 'required|string|exists:agent_stores,id',
                'customer_id' => 'required|string|exists:users,id',
                'amount' => 'required|numeric|min:0.01|max:10000',
                'currency' => 'required|string|size:3',
                'metadata' => 'nullable|array',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors(),
                ], 422);
            }

            $store = $this->agentService->getAgentStoreById($request->store_id);
            
            if (!$store) {
                return response()->json([
                    'success' => false,
                    'message' => 'Agent store not found',
                ], 404);
            }

            // Check if store belongs to user
            if ($store->user_id !== Auth::id()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized',
                ], 403);
            }

            $customer = \App\Models\User::findOrFail($request->customer_id);
            $result = $this->agentService->processCashOut(
                $store,
                $customer,
                $request->amount,
                $request->currency,
                $request->metadata ?? []
            );
            
            return response()->json([
                'success' => true,
                'message' => 'Cash-out processed successfully',
                'data' => $result,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }

}
