<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Str;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'email',
        'password',
        'first_name',
        'last_name',
        'phone',
        'user_type',
        'status',
        'email_verified',
        'admin_approved',
        'email_verification_token',
        'password_reset_token',
        'current_plan_id',
        'subscription_status',
        'subscription_expires_at',
        'auto_renew',
    ];

    protected $hidden = [
        'password',
    ];

    protected $casts = [
        'email_verified' => 'boolean',
        'admin_approved' => 'boolean',
        'subscription_expires_at' => 'datetime',
        'auto_renew' => 'boolean',
    ];

    protected static function boot()
    {
        parent::boot();
        
        static::creating(function ($model) {
            if (empty($model->id)) {
                $model->id = Str::uuid()->toString();
            }
        });
    }

    // Relationships
    public function agentStores(): HasMany
    {
        return $this->hasMany(AgentStore::class);
    }

    public function sentTransfers(): HasMany
    {
        return $this->hasMany(Transfer::class, 'sender_id');
    }

    public function notifications(): HasMany
    {
        return $this->hasMany(Notification::class);
    }

    // Subscription relationships
    public function currentPlan(): BelongsTo
    {
        return $this->belongsTo(SubscriptionPlan::class, 'current_plan_id');
    }

    public function subscriptions(): HasMany
    {
        return $this->hasMany(UserSubscription::class);
    }

    public function activeSubscription(): HasOne
    {
        return $this->hasOne(UserSubscription::class)->where('status', 'active');
    }

    public function monthlyUsage(): HasMany
    {
        return $this->hasMany(UserMonthlyUsage::class);
    }

    public function currentMonthUsage(): HasOne
    {
        return $this->hasOne(UserMonthlyUsage::class)
                    ->where('month_year', now()->format('Y-m'));
    }

    // Wallet relationships
    public function wallets(): HasMany
    {
        return $this->hasMany(Wallet::class);
    }

    public function walletTransactions(): HasMany
    {
        return $this->hasMany(WalletTransaction::class);
    }

    // Payment method relationships
    public function paymentMethods(): HasMany
    {
        return $this->hasMany(PaymentMethod::class);
    }

    public function defaultPaymentMethod(): HasOne
    {
        return $this->hasOne(PaymentMethod::class)->where('is_default', true);
    }

    // Agent commission relationships
    public function agentCommissions(): HasMany
    {
        return $this->hasMany(AgentCommission::class, 'agent_store_id');
    }

    // Beneficiary relationships
    public function beneficiaries(): HasMany
    {
        return $this->hasMany(Beneficiary::class);
    }

    public function beneficiaryOf(): HasMany
    {
        return $this->hasMany(Beneficiary::class, 'beneficiary_user_id');
    }

    // Subscription helper methods
    public function hasActiveSubscription(): bool
    {
        return $this->subscription_status === 'active' && 
               ($this->subscription_expires_at === null || $this->subscription_expires_at > now());
    }

    public function isOnFreePlan(): bool
    {
        return $this->subscription_status === 'free' || 
               ($this->currentPlan && $this->currentPlan->isFree());
    }

    public function canMakeTransfer($amount): bool
    {
        if ($this->isOnFreePlan()) {
            return true; // Free plan users can always try (will be checked at transfer time)
        }

        $currentUsage = $this->currentMonthUsage;
        $planLimit = $this->currentPlan?->monthly_limit;

        if ($planLimit === null) {
            return true; // Unlimited plan
        }

        return ($currentUsage?->total_amount ?? 0) + $amount <= $planLimit;
    }

    public function getRemainingMonthlyLimit(): ?float
    {
        if ($this->isOnFreePlan()) {
            return null;
        }

        $currentUsage = $this->currentMonthUsage;
        $planLimit = $this->currentPlan?->monthly_limit;

        if ($planLimit === null) {
            return null; // Unlimited plan
        }

        return max(0, $planLimit - ($currentUsage?->total_amount ?? 0));
    }
}
