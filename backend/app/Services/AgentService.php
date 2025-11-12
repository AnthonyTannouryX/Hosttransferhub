<?php

namespace App\Services;

use App\Interfaces\AgentInterface;
use App\Models\User;
use App\Models\AgentStore;
use App\Models\AgentCommission;
use App\Services\WalletService;
use App\Services\SystemWalletService;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;

class AgentService
{
    protected AgentInterface $agentRepository;
    protected WalletService $walletService;
    protected SystemWalletService $systemWalletService;

    public function __construct(AgentInterface $agentRepository, WalletService $walletService)
    {
        $this->agentRepository = $agentRepository;
        $this->walletService = $walletService;
        $this->systemWalletService = new SystemWalletService($walletService);
    }

    /**
     * Get agent stores for user
     */
    public function getAgentStores(User $user): Collection
    {
        return $this->agentRepository->getAgentStores($user);
    }

    /**
     * Create agent store
     */
    public function createAgentStore(User $user, array $details): AgentStore
    {
        return $this->agentRepository->createAgentStore($user, $details);
    }

    /**
     * Process cash-in operation with automatic commission
     */
    public function processCashIn(User $agent, User $customer, float $amount, string $currency, string $description = 'Cash-in operation'): array
    {
        return DB::transaction(function () use ($agent, $customer, $amount, $currency, $description) {
            // Add money to customer's wallet
            $customerTransaction = $this->walletService->depositFunds(
                $customer,
                $currency,
                $amount,
                $description
            );

            // Calculate and pay agent commission
            $commissionAmount = $this->systemWalletService->calculateAgentCommission($amount);
            $agentCommission = $this->systemWalletService->payAgentCommission(
                $agent,
                $commissionAmount,
                $currency,
                'Commission for cash-in: $' . $amount
            );

            // Record commission in agent's records
            $agentStore = $agent->agentStores()->first();
            if ($agentStore) {
                $this->agentRepository->recordCommission(
                    $agentStore,
                    'cash_in',
                    $amount,
                    $this->systemWalletService->calculateAgentCommissionRate(),
                    $customerTransaction->id,
                    ['customer_id' => $customer->id, 'currency' => $currency]
                );
            }

            return [
                'customer_transaction' => $customerTransaction,
                'agent_commission' => $agentCommission,
                'commission_amount' => $commissionAmount,
            ];
        });
    }

    /**
     * Process cash-out operation with automatic commission
     */
    public function processCashOut(User $agent, User $customer, float $amount, string $currency, string $description = 'Cash-out operation'): array
    {
        return DB::transaction(function () use ($agent, $customer, $amount, $currency, $description) {
            // Check if customer has sufficient balance
            if (!$this->walletService->hasSufficientBalance($customer, $currency, $amount)) {
                throw new \Exception('Customer has insufficient balance for cash-out');
            }

            // Withdraw money from customer's wallet
            $customerTransaction = $this->walletService->withdrawFunds(
                $customer,
                $currency,
                $amount,
                $description
            );

            // Calculate and pay agent commission
            $commissionAmount = $this->systemWalletService->calculateAgentCommission($amount);
            $agentCommission = $this->systemWalletService->payAgentCommission(
                $agent,
                $commissionAmount,
                $currency,
                'Commission for cash-out: $' . $amount
            );

            // Record commission in agent's records
            $agentStore = $agent->agentStores()->first();
            if ($agentStore) {
                $this->agentRepository->recordCommission(
                    $agentStore,
                    'cash_out',
                    $amount,
                    $this->systemWalletService->calculateAgentCommissionRate(),
                    $customerTransaction->id,
                    ['customer_id' => $customer->id, 'currency' => $currency]
                );
            }

            return [
                'customer_transaction' => $customerTransaction,
                'agent_commission' => $agentCommission,
                'commission_amount' => $commissionAmount,
            ];
        });
    }

    /**
     * Get agent dashboard metrics
     */
    public function getAgentDashboard(AgentStore $store): array
    {
        return $this->agentRepository->getAgentDashboardMetrics($store);
    }

    /**
     * Get agent performance metrics
     */
    public function getAgentPerformance(AgentStore $store, int $days = 30): array
    {
        return $this->agentRepository->getAgentPerformanceMetrics($store, $days);
    }
}