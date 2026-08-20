<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Card;
use App\Models\Movement;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CardController extends Controller
{
    public function index()
    {
        $cards = Card::with(['client', 'account', 'agency', 'cabinet', 'drawer', 'assignedAgent'])->get();
        return response()->json($cards);
    }

    public function store(Request $request)
    {
        $request->validate([
            'client_id' => 'required|exists:clients,id',
            'account_id' => 'required|exists:accounts,id',
            'card_number_masked' => 'required|string|max:20',
            'card_number_hash' => 'required|string|max:255',
            'brand' => 'required|in:VISA,MASTERCARD',
            'type' => 'required|in:Classic,Gold,Platinum,Business,Standard',
            'category' => 'required|in:Debit,Credit',
            'issue_date' => 'required|date',
            'expiry_date' => 'required|date|after:issue_date',
            'status' => 'required|in:En stock,À remettre,Remise,Bloquée,Expirée',
            'agency_id' => 'required|exists:agencies,id',
            'cabinet_id' => 'required|exists:cabinets,id',
            'drawer_id' => 'required|exists:drawers,id',
            'row_letter' => 'required|string|size:1|uppercase',
            'col_number' => 'required|integer|min:1|max:20',
            'assigned_agent_id' => 'nullable|exists:users,id',
        ]);

        $card = Card::create($request->all());
        return response()->json($card->load(['client', 'account', 'agency', 'cabinet', 'drawer', 'assignedAgent']), 201);
    }

    public function show(Card $card)
    {
        $card->load(['client', 'account', 'agency', 'cabinet', 'drawer', 'assignedAgent', 'movements']);
        return response()->json($card);
    }

    public function update(Request $request, Card $card)
    {
        $request->validate([
            'client_id' => 'required|exists:clients,id',
            'account_id' => 'required|exists:accounts,id',
            'card_number_masked' => 'required|string|max:20',
            'card_number_hash' => 'required|string|max:255',
            'brand' => 'required|in:VISA,MASTERCARD',
            'type' => 'required|in:Classic,Gold,Platinum,Business,Standard',
            'category' => 'required|in:Debit,Credit',
            'issue_date' => 'required|date',
            'expiry_date' => 'required|date|after:issue_date',
            'status' => 'required|in:En stock,À remettre,Remise,Bloquée,Expirée',
            'agency_id' => 'required|exists:agencies,id',
            'cabinet_id' => 'required|exists:cabinets,id',
            'drawer_id' => 'required|exists:drawers,id',
            'row_letter' => 'required|string|size:1|uppercase',
            'col_number' => 'required|integer|min:1|max:20',
            'assigned_agent_id' => 'nullable|exists:users,id',
        ]);

        $card->update($request->all());
        return response()->json($card->load(['client', 'account', 'agency', 'cabinet', 'drawer', 'assignedAgent']));
    }

    public function destroy(Card $card)
    {
        $card->delete();
        return response()->json(null, 204);
    }

    public function move(Request $request, Card $card)
    {
        $request->validate([
            'to_agency_id' => 'required|exists:agencies,id',
            'to_cabinet_id' => 'required|exists:cabinets,id',
            'to_drawer_id' => 'required|exists:drawers,id',
            'to_row' => 'required|string|size:1|uppercase',
            'to_col' => 'required|integer|min:1|max:20',
            'reason' => 'nullable|string|max:255',
        ]);

        // Create movement record
        Movement::create([
            'card_id' => $card->id,
            'from_agency_id' => $card->agency_id,
            'to_agency_id' => $request->to_agency_id,
            'from_cabinet_id' => $card->cabinet_id,
            'to_cabinet_id' => $request->to_cabinet_id,
            'from_drawer_id' => $card->drawer_id,
            'to_drawer_id' => $request->to_drawer_id,
            'from_row' => $card->row_letter,
            'to_row' => $request->to_row,
            'from_col' => $card->col_number,
            'to_col' => $request->to_col,
            'moved_by_user_id' => $request->user()->id,
            'reason' => $request->reason ?? 'Réorganisation interne',
        ]);

        // Update card position
        $card->update([
            'agency_id' => $request->to_agency_id,
            'cabinet_id' => $request->to_cabinet_id,
            'drawer_id' => $request->to_drawer_id,
            'row_letter' => $request->to_row,
            'col_number' => $request->to_col,
        ]);

        return response()->json($card->load(['agency', 'cabinet', 'drawer']));
    }

    public function updateStatus(Request $request, Card $card)
    {
        $request->validate([
            'status' => 'required|in:En stock,À remettre,Remise,Bloquée,Expirée',
        ]);

        $card->update(['status' => $request->status]);

        if ($request->status === 'Remise') {
            $card->update(['delivered_at' => now()]);
        }

        return response()->json($card);
    }
}
