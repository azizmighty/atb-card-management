<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ClientController extends Controller
{
    public function index()
    {
        $clients = Client::with(['agency', 'accounts', 'cards'])->get();
        return response()->json($clients);
    }

    public function store(Request $request)
    {
        $request->validate([
            'cin' => 'required|string|max:20|unique:clients',
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'phone' => 'required|string|max:30',
            'email' => 'required|email|max:150',
            'address' => 'required|string|max:255',
            'photo_url' => 'nullable|string|max:255',
            'agency_id' => 'required|exists:agencies,id',
            'status' => 'required|in:Actif,Inactif,En Attente',
        ]);

        $client = Client::create($request->all());
        return response()->json($client->load('agency'), 201);
    }

    public function show(Client $client)
    {
        $client->load(['agency', 'accounts', 'cards']);
        return response()->json($client);
    }

    public function update(Request $request, Client $client)
    {
        $request->validate([
            'cin' => ['required', 'string', 'max:20', Rule::unique('clients')->ignore($client->id)],
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'phone' => 'required|string|max:30',
            'email' => ['required', 'email', 'max:150', Rule::unique('clients')->ignore($client->id)],
            'address' => 'required|string|max:255',
            'photo_url' => 'nullable|string|max:255',
            'agency_id' => 'required|exists:agencies,id',
            'status' => 'required|in:Actif,Inactif,En Attente',
        ]);

        $client->update($request->all());
        return response()->json($client->load('agency'));
    }

    public function destroy(Client $client)
    {
        $client->delete();
        return response()->json(null, 204);
    }
}
