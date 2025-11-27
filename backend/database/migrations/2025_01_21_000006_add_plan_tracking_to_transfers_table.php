<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

<<<<<<< Updated upstream
return new class extends Migration
{
=======
return new class extends Migration {
>>>>>>> Stashed changes
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('transfers', function (Blueprint $table) {
<<<<<<< Updated upstream
            $table->uuid('plan_id')->nullable()->after('agent_store_id');
            $table->string('plan_name')->nullable()->after('plan_id'); // Cache plan name for historical tracking
            $table->json('fee_breakdown')->nullable()->after('plan_name'); // Store detailed fee structure
            $table->decimal('base_fee', 10, 2)->default(0)->after('fee_breakdown'); // Base transfer fee
            $table->decimal('express_fee', 10, 2)->default(0)->after('base_fee'); // Express speed fee
            $table->decimal('plan_discount', 10, 2)->default(0)->after('express_fee'); // Discount applied from plan
            $table->enum('speed_tier', ['standard', 'express', 'instant'])->default('standard')->after('plan_discount');
            
            $table->foreign('plan_id')->references('id')->on('subscription_plans')->onDelete('set null');
=======
            // plan_id + foreign key
            if (!Schema::hasColumn('transfers', 'plan_id')) {
                $table->uuid('plan_id')->nullable()->after('agent_store_id');
                $table->foreign('plan_id')
                    ->references('id')
                    ->on('subscription_plans')
                    ->onDelete('set null');
            }

            if (!Schema::hasColumn('transfers', 'plan_name')) {
                $table->string('plan_name')->nullable()->after('plan_id');
            }

            if (!Schema::hasColumn('transfers', 'fee_breakdown')) {
                $table->json('fee_breakdown')->nullable()->after('plan_name');
            }

            if (!Schema::hasColumn('transfers', 'base_fee')) {
                $table->decimal('base_fee', 10, 2)->default(0)->after('fee_breakdown');
            }

            if (!Schema::hasColumn('transfers', 'express_fee')) {
                $table->decimal('express_fee', 10, 2)->default(0)->after('base_fee');
            }

            if (!Schema::hasColumn('transfers', 'plan_discount')) {
                $table->decimal('plan_discount', 10, 2)->default(0)->after('express_fee');
            }

            if (!Schema::hasColumn('transfers', 'speed_tier')) {
                $table->enum('speed_tier', ['standard', 'express', 'instant'])
                    ->default('standard')
                    ->after('plan_discount');
            }
>>>>>>> Stashed changes
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('transfers', function (Blueprint $table) {
<<<<<<< Updated upstream
            $table->dropForeign(['plan_id']);
            $table->dropColumn([
                'plan_id', 
                'plan_name', 
                'fee_breakdown', 
                'base_fee', 
                'express_fee', 
                'plan_discount', 
=======
            // These may fail if FK/columns don't exist, but usually fine unless you rollback.
            $table->dropForeign(['plan_id']);

            $table->dropColumn([
                'plan_id',
                'plan_name',
                'fee_breakdown',
                'base_fee',
                'express_fee',
                'plan_discount',
>>>>>>> Stashed changes
                'speed_tier'
            ]);
        });
    }
};
