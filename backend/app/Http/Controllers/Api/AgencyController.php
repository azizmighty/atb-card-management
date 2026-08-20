<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Agency;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AgencyController extends Controller
{
    public function index()
    {
        $agencies = Agency::with(['cabinets', 'users'])->get();
        return response()->json($agencies);
    }

    public function store(Request $request)
    {
        $request->validate([
            'code' => 'required|string|max:20|unique:agencies',
            'name' => 'required|string|max:150',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:100',
            'phone' => 'required|string|max:50',
            'manager' => 'required|string|max:150',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'status' => 'required|in:Active,Inactive',
        ]);

        $agency = Agency::create($request->all());
        return response()->json($agency, 201);
    }

    public function show(Agency $agency)
    {
        $agency->load(['cabinets.drawers', 'users.role', 'clients', 'cards']);
        return response()->json($agency);
    }

    public function update(Request $request, Agency $agency)
    {
        $request->validate([
            'code' => ['required', 'string', 'max:20', Rule::unique('agencies')->ignore($agency->id)],
            'name' => 'required|string|max:150',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:100',
            'phone' => 'required|string|max:50',
            'manager' => 'required|string|max:150',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'status' => 'required|in:Active,Inactive',
        ]);

        $agency->update($request->all());
        return response()->json($agency);
    }

    public function destroy(Agency $agency)
    {
        $agency->delete();
        return response()->json(null, 204);
    }
}
