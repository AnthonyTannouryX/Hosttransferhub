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
use App\Models\AgentStore;
use Illuminate\Support\Facades\DB;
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

    // Public method to get all agent stores with location data
    public function publicStores(): JsonResponse
    {
        $stores = AgentStore::query()
            ->select('id', 'store_name', 'address', 'city', 'country', 'latitude', 'longitude', 'phone', 'status')
            ->whereNotNull('latitude')
            ->whereNotNull('longitude')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $stores,
        ]);
    }
    public function filteredPublicStores(Request $request): JsonResponse
    {
        // 1) read query params from frontend
        $search = $request->query('q');
        $city = $request->query('city');
        $status = $request->query('status');
        $openNow = filter_var($request->query('open_now'), FILTER_VALIDATE_BOOLEAN);
        $type = $request->query('type');                // 'cash_in' | 'cash_out' | 'mobile_wallet'
        $lat = $request->query('lat');
        $lng = $request->query('lng');
        $radius = (float) $request->query('radius_km', 25);
        $sort = $request->query('sort');               // 'distance' | 'newest'

        // 2) base query (+ include created_at for sorting, and service flags)
        $query = AgentStore::query()
            ->select(
                'id',
                'store_name',
                'address',
                'city',
                'country',
                'latitude',
                'longitude',
                'phone',
                'status',
                'supports_cash_in',
                'supports_cash_out',
                'supports_mobile_wallet',
                'created_at'
            )
            ->whereNotNull('latitude')
            ->whereNotNull('longitude');

        // 3) basic filters
        $search = trim((string) $search);
        if ($search !== '') {
            $query->where(function ($w) use ($search) {
                $w->where('store_name', 'like', "%{$search}%")
                    ->orWhere('address', 'like', "%{$search}%")
                    ->orWhere('city', 'like', "%{$search}%");
            });
        }

        if (!empty($city)) {
            $query->where('city', $city);
        }

        if (!empty($status)) {
            $query->where('status', $status);
        }

        // 4) tab filters
        if ($openNow) {
            // until opening-hours exist, map "open now" → active
            $query->where('status', 'active');
        }

        // map service tabs to the real flags
        if (!empty($type)) {
            if ($type === 'cash_in') {
                $query->where('supports_cash_in', 1);
            } elseif ($type === 'cash_out') {
                $query->where('supports_cash_out', 1);
            } elseif ($type === 'mobile_wallet') {
                $query->where('supports_mobile_wallet', 1);
            }
        }

        // 5) distance filter (Haversine) if lat/lng provided
        $addedDistance = false;
        if (is_numeric($lat) && is_numeric($lng)) {
            $lat = (float) $lat;
            $lng = (float) $lng;

            $distanceExpr = DB::raw("
            (6371 * acos(
                cos(radians($lat)) *
                cos(radians(latitude)) *
                cos(radians(longitude) - radians($lng)) +
                sin(radians($lat)) *
                sin(radians(latitude))
            )) as distance_km
        ");

            $query->addSelect($distanceExpr)
                ->having('distance_km', '<=', $radius);

            $addedDistance = true;
        }

        // 6) sorting
        if ($sort === 'distance' && $addedDistance) {
            $query->orderBy('distance_km');
        } else {
            $query->orderByDesc('created_at');
        }

        // 7) fetch & shape
        $stores = $query->get()->map(function ($s) {
            return [
                'id' => $s->id,
                'store_name' => $s->store_name,
                'address' => $s->address,
                'city' => $s->city,
                'country' => $s->country,
                'latitude' => (float) $s->latitude,
                'longitude' => (float) $s->longitude,
                'phone' => $s->phone,
                'status' => $s->status,
                'services' => [
                    'cash_in' => (bool) $s->supports_cash_in,
                    'cash_out' => (bool) $s->supports_cash_out,
                    'mobile_wallet' => (bool) $s->supports_mobile_wallet,
                ],
                'distance_km' => isset($s->distance_km) ? round($s->distance_km, 2) : null,
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $stores,
        ]);
    }

    public function storeSuggestions(Request $request): JsonResponse
    {
        $term = trim($request->query('q', ''));
        if ($term === '') {
            return response()->json(['success' => true, 'data' => []]);
        }

        $suggestions = AgentStore::query()
            ->select('id', 'store_name')
            ->where(function ($q) use ($term) {
                $q->where('store_name', 'like', "%{$term}%")
                    ->orWhere('address', 'like', "%{$term}%")
                    ->orWhere('city', 'like', "%{$term}%");
            })
            ->orderBy('store_name')
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $suggestions,
        ]);
    }



}
