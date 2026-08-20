<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Agency;

class AgencySeeder extends Seeder
{
    public function run(): void
    {
        $agencies = [
            [
                'code' => 'AG001',
                'name' => 'Agence Tunis Centre',
                'address' => 'Avenue Habib Bourguiba, Tunis',
                'city' => 'Tunis',
                'phone' => '+216 71 123 456',
                'manager' => 'Mohamed Ben Ali',
                'latitude' => 36.8065,
                'longitude' => 10.1815,
                'status' => 'Active'
            ],
            [
                'code' => 'AG002',
                'name' => 'Agence Sfax',
                'address' => 'Avenue Habib Bourguiba, Sfax',
                'city' => 'Sfax',
                'phone' => '+216 74 234 567',
                'manager' => 'Fatma Trabelsi',
                'latitude' => 34.7406,
                'longitude' => 10.7603,
                'status' => 'Active'
            ],
            [
                'code' => 'AG003',
                'name' => 'Agence Sousse',
                'address' => 'Boulevard Farhat Hached, Sousse',
                'city' => 'Sousse',
                'phone' => '+216 73 345 678',
                'manager' => 'Ahmed Kallel',
                'latitude' => 35.8256,
                'longitude' => 10.6084,
                'status' => 'Active'
            ],
            [
                'code' => 'AG004',
                'name' => 'Agence Gabès',
                'address' => 'Avenue de la République, Gabès',
                'city' => 'Gabès',
                'phone' => '+216 75 456 789',
                'manager' => 'Samia Masmoudi',
                'latitude' => 33.8815,
                'longitude' => 10.0982,
                'status' => 'Active'
            ],
            [
                'code' => 'AG005',
                'name' => 'Agence Bizerte',
                'address' => 'Rue du Port, Bizerte',
                'city' => 'Bizerte',
                'phone' => '+216 72 567 890',
                'manager' => 'Khaled Jaziri',
                'latitude' => 37.2744,
                'longitude' => 9.8739,
                'status' => 'Active'
            ],
        ];

        foreach ($agencies as $agency) {
            Agency::firstOrCreate(
                ['code' => $agency['code']],
                $agency
            );
        }
    }
}
