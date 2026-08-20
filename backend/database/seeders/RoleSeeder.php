<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            [
                'code' => 'ADMIN',
                'name' => 'Administrateur',
                'description' => 'Accès complet au système, gestion des utilisateurs, agences, armoires et audit'
            ],
            [
                'code' => 'AGENT',
                'name' => 'Agent Guichet',
                'description' => 'Recherche de cartes, consultation, modification de statut, déplacement de carte'
            ],
        ];

        foreach ($roles as $role) {
            Role::firstOrCreate(
                ['code' => $role['code']],
                $role
            );
        }
    }
}
