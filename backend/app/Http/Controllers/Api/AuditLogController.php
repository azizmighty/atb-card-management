<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use Illuminate\Http\Request;

class AuditLogController extends Controller
{
    public function index(Request $request)
    {
        $query = AuditLog::with(['user', 'agency']);

        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        if ($request->has('action')) {
            $query->where('action', $request->action);
        }

        if ($request->has('module')) {
            $query->where('module', $request->module);
        }

        if ($request->has('agency_id')) {
            $query->where('agency_id', $request->agency_id);
        }

        $logs = $query->orderBy('created_at', 'desc')->get();
        return response()->json($logs);
    }
}
