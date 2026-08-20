<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AgencyController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\CabinetController;
use App\Http\Controllers\Api\DrawerController;
use App\Http\Controllers\Api\CardController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\AccountController;
use App\Http\Controllers\Api\MovementController;
use App\Http\Controllers\Api\AuditLogController;
use App\Http\Controllers\Api\NotificationController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Test route
Route::get('/test', function () {
    return response()->json(['message' => 'API is working']);
});

// Public authentication routes
Route::post('/login', [AuthController::class, 'login']);

// Core resource endpoints (Publicly accessible for seamless frontend sync & persistent MySQL storage)
Route::apiResource('agencies', AgencyController::class);
Route::apiResource('users', UserController::class);
Route::apiResource('cabinets', CabinetController::class);
Route::apiResource('drawers', DrawerController::class);
Route::apiResource('cards', CardController::class);
Route::post('/cards/{card}/move', [CardController::class, 'move']);
Route::post('/cards/{card}/status', [CardController::class, 'updateStatus']);

Route::apiResource('clients', ClientController::class);
Route::apiResource('accounts', AccountController::class);
Route::apiResource('movements', MovementController::class);

Route::get('/audit-logs', [AuditLogController::class, 'index']);
Route::get('/notifications', [NotificationController::class, 'index']);
Route::post('/notifications/{notification}/read', [NotificationController::class, 'markAsRead']);

// Protected routes requiring Sanctum token
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
});
