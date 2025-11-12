<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Carbon\Carbon;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();

        // --- Create/Update the admin user idempotently ---
        $email = 'admin@transferhub.com';

        // Optional: pick a plan if available
        $planId = null;
        if (Schema::hasTable('subscription_plans')) {
            $plan = DB::table('subscription_plans')
                ->whereIn('name', ['Enterprise', 'Business', 'Personal'])
                ->orderByRaw("FIELD(name,'Enterprise','Business','Personal')")
                ->first();
            if ($plan)
                $planId = $plan->id ?? null;
        }

        $userPayload = [
            'id' => (string) Str::uuid(),
            'email' => $email,
            'password' => Hash::make('admin123'),
            'first_name' => 'Admin',
            'last_name' => 'TransferHub',
            'phone' => '+1234567890',
            'user_type' => 'admin',
            'status' => 'active',
            'created_at' => $now,
            'updated_at' => $now,
        ];
        if (Schema::hasColumn('users', 'email_verified_at')) {
            $userPayload['email_verified_at'] = $now;
        }
        if (Schema::hasColumn('users', 'email_verified')) {
            $userPayload['email_verified'] = 1;
        }
        if (Schema::hasColumn('users', 'admin_approved')) {
            $userPayload['admin_approved'] = 1;
        }
        if (Schema::hasColumn('users', 'subscription_status')) {
            $userPayload['subscription_status'] = 'active';
        }
        if (Schema::hasColumn('users', 'current_plan_id')) {
            $userPayload['current_plan_id'] = $planId;
        }

        DB::table('users')->updateOrInsert(
            ['email' => $email],
            $userPayload
        );

        // Ensure wallets for all currencies (if tables exist)
        $admin = DB::table('users')->where('email', $email)->first();
        if (!$admin) {
            $this->command->warn('Admin user not found after upsert.');
            return;
        }

        if (Schema::hasTable('currencies') && Schema::hasTable('wallets')) {
            $codes = DB::table('currencies')->pluck('code')->all();
            foreach ($codes as $code) {
                $exists = DB::table('wallets')
                    ->where('user_id', $admin->id)
                    ->where('currency', $code)
                    ->exists();

                if (!$exists) {
                    DB::table('wallets')->insert([
                        'id' => (string) Str::uuid(),
                        'user_id' => $admin->id,
                        'currency' => $code,
                        'balance' => 0.00,
                        'is_active' => 1,
                        'metadata' => json_encode([
                            'created_by' => 'admin_seeder',
                            'purpose' => 'admin_fee_collection',
                        ]),
                        'created_at' => $now,
                        'updated_at' => $now,
                    ]);
                }
            }
        }

        $this->command->info('Admin account created/updated successfully!');
        $this->command->info('Email: admin@transferhub.com | Password: admin123');
    }
}
