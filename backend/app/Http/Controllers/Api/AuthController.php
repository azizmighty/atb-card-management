<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        // Validate input
        $validated = $request->validate([
            'username' => 'required|string|min:3|max:50',
            'password' => 'required|string|min:6',
        ], [
            'username.required' => 'Username is required',
            'username.min' => 'Username must be at least 3 characters',
            'password.required' => 'Password is required',
            'password.min' => 'Password must be at least 6 characters',
        ]);

        // Find user
        $user = User::where('username', $validated['username'])->first();

        // Check if user exists and password is correct
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials',
                'errors' => ['username' => ['User not found']]
            ], 401);
        }

        if (!Hash::check($validated['password'], $user->password_hash)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials',
                'errors' => ['password' => ['Incorrect password']]
            ], 401);
        }

        // Check if user is active
        if ($user->status !== 'Active') {
            return response()->json([
                'success' => false,
                'message' => 'Account is not active',
                'errors' => ['status' => ['Your account is ' . $user->status]]
            ], 403);
        }

        // Update last login
        $user->last_login = now();
        $user->save();

        // Create token
        $token = $user->createToken('auth-token')->plainTextToken;

        // Log the login
        try {
            $this->logAudit($user, 'LOGIN', 'Authentication', 'User logged in successfully');
        } catch (\Exception $e) {
            // Continue even if audit logging fails
        }

        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'user' => $user->load('role', 'agency'),
            'token' => $token,
        ]);
    }

    public function logout(Request $request)
    {
        $user = $request->user();
        
        // Revoke token
        $request->user()->currentAccessToken()->delete();

        // Log the logout
        $this->logAudit($user, 'LOGOUT', 'Authentication', 'User logged out');

        return response()->json([
            'message' => 'Logged out successfully',
        ]);
    }

    public function user(Request $request)
    {
        return response()->json([
            'user' => $request->user()->load('role', 'agency'),
        ]);
    }

    private function logAudit($user, $action, $module, $details)
    {
        $user->auditLogs()->create([
            'user_name' => $user->first_name . ' ' . $user->last_name,
            'role' => $user->role->name,
            'action' => $action,
            'module' => $module,
            'details' => $details,
            'ip_address' => request()->ip(),
            'agency_id' => $user->agency_id,
        ]);
    }
}
