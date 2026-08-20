<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cabinet;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CabinetController extends Controller
{
    public function index()
    {
        $cabinets = Cabinet::with(['agency', 'drawers'])->get();
        return response()->json($cabinets);
    }

    public function store(Request $request)
    {
        $request->validate([
            'agency_id' => 'required|exists:agencies,id',
            'code' => 'required|string|max:20',
            'name' => 'required|string|max:100',
            'total_drawers' => 'required|integer|min:1',
        ]);

        $cabinet = Cabinet::create($request->all());
        return response()->json($cabinet->load('agency'), 201);
    }

    public function show(Cabinet $cabinet)
    {
        $cabinet->load(['agency', 'drawers', 'cards']);
        return response()->json($cabinet);
    }

    public function update(Request $request, Cabinet $cabinet)
    {
        $request->validate([
            'agency_id' => 'required|exists:agencies,id',
            'code' => 'required|string|max:20',
            'name' => 'required|string|max:100',
            'total_drawers' => 'required|integer|min:1',
        ]);

        $cabinet->update($request->all());
        return response()->json($cabinet->load('agency'));
    }

    public function destroy(Cabinet $cabinet)
    {
        $cabinet->delete();
        return response()->json(null, 204);
    }
}
