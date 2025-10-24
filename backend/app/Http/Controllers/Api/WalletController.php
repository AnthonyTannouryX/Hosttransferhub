<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Wallet;
use App\Models\WalletTransaction;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class WalletController extends Controller
{
    /**
     * Get user's wallets
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $user = $request->user();
            $wallets = Wallet::where('user_id', $user->id)
                ->where('is_active', true)
                ->with('currencyInfo')
                ->get();

            return response()->json([
                'success' => true,
                'wallets' => $wallets->map(function ($wallet) {
                    return [
                        'id' => $wallet->id,
                        'currency' => $wallet->currency,
                        'balance' => $wallet->balance,
                        'formatted_balance' => $wallet->getFormattedBalance(),
                        'is_active' => $wallet->is_active,
                        'currency_info' => $wallet->currencyInfo,
                    ];
                }),
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch wallets',
            ], 500);
        }
    }

    /**
     * Get specific wallet details
     */
    public function show(Request $request, string $id): JsonResponse
    {
        try {
            $user = $request->user();
            $wallet = Wallet::where('id', $id)
                ->where('user_id', $user->id)
                ->with('currencyInfo')
                ->first();

            if (!$wallet) {
                return response()->json([
                    'success' => false,
                    'message' => 'Wallet not found',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'wallet' => [
                    'id' => $wallet->id,
                    'currency' => $wallet->currency,
                    'balance' => $wallet->balance,
                    'formatted_balance' => $wallet->getFormattedBalance(),
                    'is_active' => $wallet->is_active,
                    'currency_info' => $wallet->currencyInfo,
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch wallet',
            ], 500);
        }
    }

    /**
     * Get all user's wallet transactions
     */
    public function getAllTransactions(Request $request): JsonResponse
    {
        try {
            $user = $request->user();
            
            // Get all user's wallets
            $wallets = Wallet::where('user_id', $user->id)->pluck('id');
            
            if ($wallets->isEmpty()) {
                return response()->json([
                    'success' => true,
                    'transactions' => [],
                    'pagination' => [
                        'current_page' => 1,
                        'last_page' => 1,
                        'per_page' => 20,
                        'total' => 0,
                    ],
                ]);
            }

            $transactions = WalletTransaction::whereIn('wallet_id', $wallets)
                ->orderBy('created_at', 'desc')
                ->paginate(20);

            return response()->json([
                'success' => true,
                'transactions' => $transactions->map(function ($transaction) {
                    return [
                        'id' => $transaction->id,
                        'transaction_reference' => $transaction->transaction_reference,
                        'type' => $transaction->type,
                        'amount' => $transaction->amount,
                        'formatted_amount' => $transaction->getFormattedAmount(),
                        'balance_before' => $transaction->balance_before,
                        'balance_after' => $transaction->balance_after,
                        'description' => $transaction->description,
                        'status_color' => $transaction->getStatusColor(),
                        'created_at' => $transaction->created_at,
                        'metadata' => $transaction->metadata,
                    ];
                }),
                'pagination' => [
                    'current_page' => $transactions->currentPage(),
                    'last_page' => $transactions->lastPage(),
                    'per_page' => $transactions->perPage(),
                    'total' => $transactions->total(),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch wallet transactions',
            ], 500);
        }
    }

    /**
     * Get wallet transactions
     */
    public function transactions(Request $request, string $id): JsonResponse
    {
        try {
            $user = $request->user();
            $wallet = Wallet::where('id', $id)
                ->where('user_id', $user->id)
                ->first();

            if (!$wallet) {
                return response()->json([
                    'success' => false,
                    'message' => 'Wallet not found',
                ], 404);
            }

            $transactions = WalletTransaction::where('wallet_id', $wallet->id)
                ->orderBy('created_at', 'desc')
                ->paginate(20);

            return response()->json([
                'success' => true,
                'transactions' => $transactions->map(function ($transaction) {
                    return [
                        'id' => $transaction->id,
                        'transaction_reference' => $transaction->transaction_reference,
                        'type' => $transaction->type,
                        'amount' => $transaction->amount,
                        'formatted_amount' => $transaction->getFormattedAmount(),
                        'balance_before' => $transaction->balance_before,
                        'balance_after' => $transaction->balance_after,
                        'description' => $transaction->description,
                        'status_color' => $transaction->getStatusColor(),
                        'created_at' => $transaction->created_at,
                        'metadata' => $transaction->metadata,
                    ];
                }),
                'pagination' => [
                    'current_page' => $transactions->currentPage(),
                    'last_page' => $transactions->lastPage(),
                    'per_page' => $transactions->perPage(),
                    'total' => $transactions->total(),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch wallet transactions',
            ], 500);
        }
    }
}