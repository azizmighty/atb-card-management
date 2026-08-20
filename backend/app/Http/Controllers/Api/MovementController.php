<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Movement;
use Illuminate\Http\Request;

class MovementController extends Controller
{
    public function index()
    {
        $movements = Movement::with(['card', 'movedBy'])->orderBy('moved_at', 'desc')->get();
        return response()->json($movements);
    }

    public function show(Movement $movement)
    {
        $movement->load(['card', 'movedBy']);
        return response()->json($movement);
    }
}
