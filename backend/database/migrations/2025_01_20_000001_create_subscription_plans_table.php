<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('subscription_plans', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name'); // 'personal', 'business', 'enterprise'
            $table->string('display_name'); // 'Personal', 'Business', 'Enterprise'
            $table->text('description')->nullable();
            $table->decimal('price', 10, 2); // 0.00, 29.00, custom
            $table->decimal('monthly_limit', 15, 2)->nullable(); // 5000, 50000, NULL (unlimited)
            $table->decimal('transfer_fee', 10, 2)->default(4.99);
            $table->decimal('express_fee', 10, 2)->default(9.99);
            $table->enum('exchange_rate_type', ['standard', 'preferred', 'best'])->default('standard');
            $table->json('features')->nullable(); // Store plan features as JSON
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0); // For display ordering
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('subscription_plans');
    }
};
