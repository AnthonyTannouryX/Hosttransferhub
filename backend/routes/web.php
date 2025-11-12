<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

// Public page (optional)
Route::get('/', function () {
    return view('welcome');
});

// --- SESSION-BASED AUTH (Sanctum SPA) ---
// Sanctum serves the CSRF cookie at /sanctum/csrf-cookie automatically.
// These must be in web.php so they run with the "web" middleware (sessions).

Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout']);
Route::post('/register', [AuthController::class, 'register']);

// Optional if your flows use these:
Route::post('/verify-email', [AuthController::class, 'verifyEmail']);
Route::post('/resend-verification', [AuthController::class, 'resendVerification']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);
