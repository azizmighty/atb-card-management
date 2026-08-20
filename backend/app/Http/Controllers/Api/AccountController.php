<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Account;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AccountController extends Controller
{
    public function index()
    {
        $accounts = Account::with(['client', 'cards'])->get();
        return response()->json($accounts);
    }

    public function store(Request $request)
    {
        $request->validate([
            'client_id' => 'required|exists:clients,id',
            'account_number' => 'required|string|max:34|unique:accounts',
            'currency' => 'required|string|max:10',
            'opening_date' => 'required|date',
            'status' => 'required|in:Actif,Bloqué,Fermé',
        ]);

        $account = Account::create($request->all());
        return response()->json($account->load('client'), 201);
    }

    public function show(Account $account)
    {
        $account->load(['client', 'cards']);
        return response()->json($account);
    }

    public function update(Request $request, Account $account)
    {
        $request->validate([
            'client_id' => 'required|exists:clients,id',
            'account_number' => ['required', 'string', 'max:34', Rule::unique('accounts')->ignore($account->id)],
            'currency' => 'required|string|max:10',
            'opening_date' => 'required|date',
            'status' => 'required|in:Actif,Bloqué,Fermé',
        ]);

        $account->update($request->all());
        return response()->json($account->load('client'));
    }

    public function destroy(Account $account)
    {
        $account->delete();
        return response()->json(null, 204);
    }
}
