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

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'email',
        'password',
        'first_name',
        'last_name',
        'phone',
        'user_type',
        'status',
        // NOTE: use the exact DB column name
        'email_verified_at',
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
        // add if present in your schema (safe to include even if absent)
        'remember_token',
    ];

    protected $casts = [
        // your schema uses TINYINT(1) for these; cast as booleans
        'email_verified_at' => 'boolean',
        'admin_approved' => 'boolean',
        'auto_renew' => 'boolean',

        // these are timestamps in your table
        'subscription_expires_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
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

    // … keep your relationships/methods as-is …
}
