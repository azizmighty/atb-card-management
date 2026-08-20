<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Client;
use App\Models\Agency;

class ClientSeeder extends Seeder
{
    public function run(): void
    {
        $tunisAgency = Agency::where('code', 'AG001')->first();
        $sfaxAgency = Agency::where('code', 'AG002')->first();
        $sousseAgency = Agency::where('code', 'AG003')->first();

        $clients = [
            [
                'cin' => '12345678',
                'first_name' => 'Youssef',
                'last_name' => 'Ben Ahmed',
                'phone' => '+216 20 123 456',
                'email' => 'youssef.benahmed@email.tn',
                'address' => 'Rue du Lac, Tunis',
                'agency_id' => $tunisAgency->id,
                'status' => 'Actif',
            ],
            [
                'cin' => '23456789',
                'first_name' => 'Leïla',
                'last_name' => 'Masmoudi',
                'phone' => '+216 20 234 567',
                'email' => 'leila.masmoudi@email.tn',
                'address' => 'Avenue de Carthage, Tunis',
                'agency_id' => $tunisAgency->id,
                'status' => 'Actif',
            ],
            [
                'cin' => '34567890',
                'first_name' => 'Karim',
                'last_name' => 'Trabelsi',
                'phone' => '+216 20 345 678',
                'email' => 'karim.trabelsi@email.tn',
                'address' => 'Boulevard du 2 Mars, Sfax',
                'agency_id' => $sfaxAgency->id,
                'status' => 'Actif',
            ],
            [
                'cin' => '45678901',
                'first_name' => 'Nour',
                'last_name' => 'Hammami',
                'phone' => '+216 20 456 789',
                'email' => 'nour.hammami@email.tn',
                'address' => 'Rue de la République, Sousse',
                'agency_id' => $sousseAgency->id,
                'status' => 'Actif',
            ],
            [
                'cin' => '56789012',
                'first_name' => 'Amel',
                'last_name' => 'Kaddour',
                'phone' => '+216 20 567 890',
                'email' => 'amel.kaddour@email.tn',
                'address' => 'Avenue Habib Bourguiba, Tunis',
                'agency_id' => $tunisAgency->id,
                'status' => 'Actif',
            ],
            [
                'cin' => '67890123',
                'first_name' => 'Sami',
                'last_name' => 'Ben Salem',
                'phone' => '+216 20 678 901',
                'email' => 'sami.bensalem@email.tn',
                'address' => 'Rue du Commerce, Sfax',
                'agency_id' => $sfaxAgency->id,
                'status' => 'Actif',
            ],
            [
                'cin' => '78901234',
                'first_name' => 'Hela',
                'last_name' => 'Jaziri',
                'phone' => '+216 20 789 012',
                'email' => 'hela.jaziri@email.tn',
                'address' => 'Boulevard Farhat Hached, Sousse',
                'agency_id' => $sousseAgency->id,
                'status' => 'Actif',
            ],
            [
                'cin' => '89012345',
                'first_name' => 'Walid',
                'last_name' => 'Driss',
                'phone' => '+216 20 890 123',
                'email' => 'walid.driss@email.tn',
                'address' => 'Avenue de Paris, Tunis',
                'agency_id' => $tunisAgency->id,
                'status' => 'Actif',
            ],
        ];

        foreach ($clients as $client) {
            Client::firstOrCreate(
                ['cin' => $client['cin']],
                $client
            );
        }
    }
}
