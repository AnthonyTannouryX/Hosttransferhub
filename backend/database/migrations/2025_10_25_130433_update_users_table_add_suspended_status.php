<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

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
<<<<<<< Updated upstream
        // Update the status enum to include 'suspended'
        DB::statement("ALTER TABLE users DROP CONSTRAINT IF EXISTS users_status_check");
        DB::statement("ALTER TABLE users ADD CONSTRAINT users_status_check CHECK (status IN ('active', 'inactive', 'pending', 'suspended'))");
=======
        // In MySQL, easiest way: modify the column to an ENUM that includes 'suspended'
        // Assumes there is already a 'status' column in users
        DB::statement("
            ALTER TABLE users
            MODIFY COLUMN status ENUM('active', 'inactive', 'pending', 'suspended')
            NOT NULL DEFAULT 'active'
        ");
>>>>>>> Stashed changes
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
<<<<<<< Updated upstream
        // Revert back to original status values
        DB::statement("ALTER TABLE users DROP CONSTRAINT IF EXISTS users_status_check");
        DB::statement("ALTER TABLE users ADD CONSTRAINT users_status_check CHECK (status IN ('active', 'inactive', 'pending'))");
=======
        // Remove 'suspended' from allowed values
        DB::statement("
            ALTER TABLE users
            MODIFY COLUMN status ENUM('active', 'inactive', 'pending')
            NOT NULL DEFAULT 'active'
        ");
>>>>>>> Stashed changes
    }
};
