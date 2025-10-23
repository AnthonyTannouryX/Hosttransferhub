<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Transfer extends Model
{
    use HasFactory;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'transfer_reference',
        'sender_id',
        'beneficiary_id',
        'amount_sent',
        'currency_sent',
        'amount_received',
        'currency_received',
        'exchange_rate',
        'transfer_fee',
        'status',
        'agent_store_id',
        'completed_at',
    ];

    protected $casts = [
        'amount_sent' => 'decimal:2',
        'amount_received' => 'decimal:2',
        'exchange_rate' => 'decimal:8',
        'transfer_fee' => 'decimal:2',
        'completed_at' => 'datetime',
    ];

    // Relationships
    public function sender(): BelongsTo
    {
        return $this->belongsTo(User::class, 'sender_id');
    }

    public function beneficiary(): BelongsTo
    {
        return $this->belongsTo(Beneficiary::class);
    }

    public function currencySent(): BelongsTo
    {
        return $this->belongsTo(Currency::class, 'currency_sent', 'code');
    }

    public function currencyReceived(): BelongsTo
    {
        return $this->belongsTo(Currency::class, 'currency_received', 'code');
    }

    public function agentStore(): BelongsTo
    {
        return $this->belongsTo(AgentStore::class);
    }
}
