<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            SubscriptionPlanSeeder::class, // ok first
            CurrencySeeder::class,         // ✅ seed currencies BEFORE exchange rates
            ExchangeRateSeeder::class,     // now safe: FK to currencies(code) will resolve
            AdminSeeder::class,            // admin after base data
            // (optionally) TestUserSeeder::class,
            // (optionally) SearchTestUserSeeder::class,
        ]);
    }
}
