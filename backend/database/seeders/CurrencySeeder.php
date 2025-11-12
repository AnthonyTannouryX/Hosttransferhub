<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Carbon\Carbon;

class CurrencySeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();

        // All codes referenced by your ExchangeRateSeeder
        $currencies = [
            ['code' => 'USD', 'name' => 'US Dollar', 'symbol' => '$'],
            ['code' => 'EUR', 'name' => 'Euro', 'symbol' => '€'],
            ['code' => 'GBP', 'name' => 'British Pound', 'symbol' => '£'],
            ['code' => 'INR', 'name' => 'Indian Rupee', 'symbol' => '₹'],
            ['code' => 'CAD', 'name' => 'Canadian Dollar', 'symbol' => '$'],
            ['code' => 'AUD', 'name' => 'Australian Dollar', 'symbol' => '$'],
            ['code' => 'JPY', 'name' => 'Japanese Yen', 'symbol' => '¥'],
            ['code' => 'CHF', 'name' => 'Swiss Franc', 'symbol' => 'CHF'],
            ['code' => 'CNY', 'name' => 'Chinese Yuan', 'symbol' => '¥'],
        ];

        // Build rows using only columns that actually exist
        $hasName = Schema::hasColumn('currencies', 'name');
        $hasSymbol = Schema::hasColumn('currencies', 'symbol');
        $hasTS = Schema::hasColumn('currencies', 'created_at') && Schema::hasColumn('currencies', 'updated_at');

        $rows = array_map(function ($c) use ($hasName, $hasSymbol, $hasTS, $now) {
            $row = ['code' => strtoupper($c['code'])];
            if ($hasName) {
                $row['name'] = $c['name'];
            }
            if ($hasSymbol) {
                $row['symbol'] = $c['symbol'];
            }
            if ($hasTS) {
                $row['created_at'] = $now;
                $row['updated_at'] = $now;
            }
            return $row;
        }, $currencies);

        // Upsert on unique key 'code' (update optional fields if present)
        $updateCols = [];
        if ($hasName) {
            $updateCols[] = 'name';
        }
        if ($hasSymbol) {
            $updateCols[] = 'symbol';
        }
        if ($hasTS) {
            $updateCols[] = 'updated_at';
        }

        DB::table('currencies')->upsert($rows, ['code'], $updateCols);
    }
}
