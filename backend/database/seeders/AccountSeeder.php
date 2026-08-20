<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Account;
use App\Models\Client;

class AccountSeeder extends Seeder
{
    public function run(): void
    {
        $clients = Client::all();

        $accounts = [
            ['client_id' => $clients[0]->id, 'account_number' => 'TN1234567890123456789012345678901', 'currency' => 'TND', 'opening_date' => '2023-01-15', 'status' => 'Actif'],
            ['client_id' => $clients[1]->id, 'account_number' => 'TN2345678901234567890123456789012', 'currency' => 'TND', 'opening_date' => '2023-02-20', 'status' => 'Actif'],
            ['client_id' => $clients[2]->id, 'account_number' => 'TN3456789012345678901234567890123', 'currency' => 'TND', 'opening_date' => '2023-03-10', 'status' => 'Actif'],
            ['client_id' => $clients[3]->id, 'account_number' => 'TN4567890123456789012345678901234', 'currency' => 'TND', 'opening_date' => '2023-04-05', 'status' => 'Actif'],
            ['client_id' => $clients[4]->id, 'account_number' => 'TN5678901234567890123456789012345', 'currency' => 'TND', 'opening_date' => '2023-05-12', 'status' => 'Actif'],
            ['client_id' => $clients[5]->id, 'account_number' => 'TN6789012345678901234567890123456', 'currency' => 'TND', 'opening_date' => '2023-06-18', 'status' => 'Actif'],
            ['client_id' => $clients[6]->id, 'account_number' => 'TN7890123456789012345678901234567', 'currency' => 'TND', 'opening_date' => '2023-07-22', 'status' => 'Actif'],
            ['client_id' => $clients[7]->id, 'account_number' => 'TN8901234567890123456789012345678', 'currency' => 'TND', 'opening_date' => '2023-08-30', 'status' => 'Actif'],
        ];

        foreach ($accounts as $account) {
            Account::firstOrCreate(
                ['account_number' => $account['account_number']],
                $account
            );
        }
    }
}
