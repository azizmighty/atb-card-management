<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Card;
use App\Models\Account;
use App\Models\Agency;
use App\Models\Cabinet;
use App\Models\Drawer;
use App\Models\User;

class CardSeeder extends Seeder
{
    public function run(): void
    {
        $accounts = Account::all();
        $tunisAgency = Agency::where('code', 'AG001')->first();
        $sfaxAgency = Agency::where('code', 'AG002')->first();
        $sousseAgency = Agency::where('code', 'AG003')->first();
        
        $tunisCabinet1 = Cabinet::where('code', 'CAB-TN-01')->first();
        $tunisCabinet2 = Cabinet::where('code', 'CAB-TN-02')->first();
        $sfaxCabinet1 = Cabinet::where('code', 'CAB-SF-01')->first();
        $sousseCabinet1 = Cabinet::where('code', 'CAB-SO-01')->first();
        
        $tunisDrawer1 = Drawer::where('cabinet_id', $tunisCabinet1->id)->where('drawer_number', 1)->first();
        $tunisDrawer2 = Drawer::where('cabinet_id', $tunisCabinet2->id)->where('drawer_number', 1)->first();
        $sfaxDrawer1 = Drawer::where('cabinet_id', $sfaxCabinet1->id)->where('drawer_number', 1)->first();
        $sousseDrawer1 = Drawer::where('cabinet_id', $sousseCabinet1->id)->where('drawer_number', 1)->first();
        
        $agent1 = User::where('username', 'agent1')->first();
        $agent2 = User::where('username', 'agent2')->first();

        $cards = [
            [
                'client_id' => $accounts[0]->client_id,
                'account_id' => $accounts[0]->id,
                'card_number_masked' => '**** **** **** 1234',
                'card_number_hash' => hash('sha256', '4532015112830366'),
                'brand' => 'VISA',
                'type' => 'Classic',
                'category' => 'Debit',
                'issue_date' => '2023-09-01',
                'expiry_date' => '2026-09-01',
                'status' => 'En stock',
                'agency_id' => $tunisAgency->id,
                'cabinet_id' => $tunisCabinet1->id,
                'drawer_id' => $tunisDrawer1->id,
                'row_letter' => 'A',
                'col_number' => 1,
                'assigned_agent_id' => $agent1->id,
            ],
            [
                'client_id' => $accounts[1]->client_id,
                'account_id' => $accounts[1]->id,
                'card_number_masked' => '**** **** **** 5678',
                'card_number_hash' => hash('sha256', '4532015112830367'),
                'brand' => 'MASTERCARD',
                'type' => 'Gold',
                'category' => 'Credit',
                'issue_date' => '2023-09-15',
                'expiry_date' => '2026-09-15',
                'status' => 'À remettre',
                'agency_id' => $tunisAgency->id,
                'cabinet_id' => $tunisCabinet1->id,
                'drawer_id' => $tunisDrawer1->id,
                'row_letter' => 'A',
                'col_number' => 2,
                'assigned_agent_id' => $agent1->id,
            ],
            [
                'client_id' => $accounts[2]->client_id,
                'account_id' => $accounts[2]->id,
                'card_number_masked' => '**** **** **** 9012',
                'card_number_hash' => hash('sha256', '4532015112830368'),
                'brand' => 'VISA',
                'type' => 'Platinum',
                'category' => 'Credit',
                'issue_date' => '2023-10-01',
                'expiry_date' => '2026-10-01',
                'status' => 'Remise',
                'agency_id' => $sfaxAgency->id,
                'cabinet_id' => $sfaxCabinet1->id,
                'drawer_id' => $sfaxDrawer1->id,
                'row_letter' => 'A',
                'col_number' => 1,
                'assigned_agent_id' => $agent2->id,
                'delivered_at' => '2023-10-05 14:30:00',
            ],
            [
                'client_id' => $accounts[3]->client_id,
                'account_id' => $accounts[3]->id,
                'card_number_masked' => '**** **** **** 3456',
                'card_number_hash' => hash('sha256', '4532015112830369'),
                'brand' => 'MASTERCARD',
                'type' => 'Classic',
                'category' => 'Debit',
                'issue_date' => '2023-10-15',
                'expiry_date' => '2026-10-15',
                'status' => 'En stock',
                'agency_id' => $sousseAgency->id,
                'cabinet_id' => $sousseCabinet1->id,
                'drawer_id' => $sousseDrawer1->id,
                'row_letter' => 'B',
                'col_number' => 1,
                'assigned_agent_id' => null,
            ],
            [
                'client_id' => $accounts[4]->client_id,
                'account_id' => $accounts[4]->id,
                'card_number_masked' => '**** **** **** 7890',
                'card_number_hash' => hash('sha256', '4532015112830370'),
                'brand' => 'VISA',
                'type' => 'Business',
                'category' => 'Credit',
                'issue_date' => '2023-11-01',
                'expiry_date' => '2026-11-01',
                'status' => 'En stock',
                'agency_id' => $tunisAgency->id,
                'cabinet_id' => $tunisCabinet2->id,
                'drawer_id' => $tunisDrawer2->id,
                'row_letter' => 'A',
                'col_number' => 1,
                'assigned_agent_id' => $agent1->id,
            ],
            [
                'client_id' => $accounts[5]->client_id,
                'account_id' => $accounts[5]->id,
                'card_number_masked' => '**** **** **** 2345',
                'card_number_hash' => hash('sha256', '4532015112830371'),
                'brand' => 'MASTERCARD',
                'type' => 'Standard',
                'category' => 'Debit',
                'issue_date' => '2023-11-15',
                'expiry_date' => '2026-11-15',
                'status' => 'Bloquée',
                'agency_id' => $sfaxAgency->id,
                'cabinet_id' => $sfaxCabinet1->id,
                'drawer_id' => $sfaxDrawer1->id,
                'row_letter' => 'A',
                'col_number' => 2,
                'assigned_agent_id' => $agent2->id,
            ],
        ];

        foreach ($cards as $card) {
            Card::firstOrCreate(
                [
                    'card_number_masked' => $card['card_number_masked']
                ],
                $card
            );
        }
    }
}
