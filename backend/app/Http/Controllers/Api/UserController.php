<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function index()
    {
        $users = User::with(['role', 'agency'])->get();
        return response()->json($users);
    }

    public function store(Request $request)
    {
        $request->validate([
            'username' => 'required|string|max:50|unique:users',
            'password' => 'required|string|min:8',
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => 'required|email|max:150|unique:users',
            'role_id' => 'required|exists:roles,id',
            'agency_id' => 'required|exists:agencies,id',
            'status' => 'required|in:Active,Inactive,Suspended',
            'avatar' => 'nullable|string|max:255',
        ]);

        $data = $request->all();
        $data['password_hash'] = Hash::make($data['password']);
        unset($data['password']);

        $user = User::create($data);
        return response()->json($user->load('role', 'agency'), 201);
    }

    public function show(User $user)
    {
        $user->load(['role', 'agency', 'assignedCards', 'movements']);
        return response()->json($user);
    }

    public function update(Request $request, User $user)
    {
        $request->validate([
            'username' => ['required', 'string', 'max:50', Rule::unique('users')->ignore($user->id)],
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => ['required', 'email', 'max:150', Rule::unique('users')->ignore($user->id)],
            'role_id' => 'required|exists:roles,id',
            'agency_id' => 'required|exists:agencies,id',
            'status' => 'required|in:Active,Inactive,Suspended',
            'avatar' => 'nullable|string|max:255',
        ]);

        if ($request->has('password')) {
            $request->validate(['password' => 'string|min:8']);
            $user->password_hash = Hash::make($request->password);
        }

        $user->update($request->except('password'));
        return response()->json($user->load('role', 'agency'));
    }

    public function destroy(User $user)
    {
        $user->delete();
        return response()->json(null, 204);
    }
}
