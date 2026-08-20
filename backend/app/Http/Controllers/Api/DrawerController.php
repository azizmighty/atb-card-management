<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Drawer;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class DrawerController extends Controller
{
    public function index()
    {
        $drawers = Drawer::with(['cabinet.agency', 'cards'])->get();
        return response()->json($drawers);
    }

    public function store(Request $request)
    {
        $request->validate([
            'cabinet_id' => 'required|exists:cabinets,id',
            'drawer_number' => 'required|integer|min:1',
            'rows_count' => 'required|integer|min:1|max:26',
            'cols_count' => 'required|integer|min:1|max:20',
        ]);

        $drawer = Drawer::create($request->all());
        return response()->json($drawer->load('cabinet.agency'), 201);
    }

    public function show(Drawer $drawer)
    {
        $drawer->load(['cabinet.agency', 'cards.client']);
        return response()->json($drawer);
    }

    public function update(Request $request, Drawer $drawer)
    {
        $request->validate([
            'cabinet_id' => 'required|exists:cabinets,id',
            'drawer_number' => 'required|integer|min:1',
            'rows_count' => 'required|integer|min:1|max:26',
            'cols_count' => 'required|integer|min:1|max:20',
        ]);

        $drawer->update($request->all());
        return response()->json($drawer->load('cabinet.agency'));
    }

    public function destroy(Drawer $drawer)
    {
        $drawer->delete();
        return response()->json(null, 204);
    }
}
