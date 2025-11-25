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
        Schema::table('beneficiaries', function (Blueprint $table) {
            // Add new fields for wallet-to-wallet transfers
            $table->uuid('beneficiary_user_id')->after('user_id');
            $table->string('nickname')->nullable()->after('beneficiary_user_id');
            
            // Remove unnecessary fields for wallet transfers
            $table->dropColumn(['email', 'phone', 'country', 'account_details']);
            
            // Add foreign key for beneficiary user
            $table->foreign('beneficiary_user_id')->references('id')->on('users')->onDelete('cascade');
            
            // Add index for better performance
            $table->index(['user_id', 'beneficiary_user_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('beneficiaries', function (Blueprint $table) {
            // Remove foreign key
            $table->dropForeign(['beneficiary_user_id']);
            
            // Remove new fields
            $table->dropColumn(['beneficiary_user_id', 'nickname']);
            
            // Restore original fields
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->string('country', 3);
            $table->text('account_details');
        });
    }
};