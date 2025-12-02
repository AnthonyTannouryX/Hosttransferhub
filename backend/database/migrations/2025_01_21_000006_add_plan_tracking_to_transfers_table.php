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
        Schema::table('transfers', function (Blueprint $table) {
            $table->uuid('plan_id')->nullable()->after('agent_store_id');
            $table->string('plan_name')->nullable()->after('plan_id'); // Cache plan name for historical tracking
            $table->json('fee_breakdown')->nullable()->after('plan_name'); // Store detailed fee structure
            $table->decimal('base_fee', 10, 2)->default(0)->after('fee_breakdown'); // Base transfer fee
            $table->decimal('express_fee', 10, 2)->default(0)->after('base_fee'); // Express speed fee
            $table->decimal('plan_discount', 10, 2)->default(0)->after('express_fee'); // Discount applied from plan
            $table->enum('speed_tier', ['standard', 'express', 'instant'])->default('standard')->after('plan_discount');
            
            $table->foreign('plan_id')->references('id')->on('subscription_plans')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('transfers', function (Blueprint $table) {
            $table->dropForeign(['plan_id']);
            $table->dropColumn([
                'plan_id', 
                'plan_name', 
                'fee_breakdown', 
                'base_fee', 
                'express_fee', 
                'plan_discount', 
                'speed_tier'
            ]);
        });
    }
};
