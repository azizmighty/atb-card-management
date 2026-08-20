<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Role;
use App\Models\Agency;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::where('code', 'ADMIN')->first();
        $agentRole = Role::where('code', 'AGENT')->first();
        
        $tunisAgency = Agency::where('code', 'AG001')->first();
        $sfaxAgency = Agency::where('code', 'AG002')->first();
        $sousseAgency = Agency::where('code', 'AG003')->first();

        $users = [
            [
                'username' => 'admin',
                'password' => 'password123',
                'first_name' => 'Admin',
                'last_name' => 'Principal',
                'email' => 'admin@atb.tn',
                'role_id' => $adminRole->id,
                'agency_id' => $tunisAgency->id,
                'status' => 'Active',
            ],
            [
                'username' => 'agent1',
                'password' => 'password123',
                'first_name' => 'Ahmed',
                'last_name' => 'Ben Salem',
                'email' => 'ahmed.bensalem@atb.tn',
                'role_id' => $agentRole->id,
                'agency_id' => $tunisAgency->id,
                'status' => 'Active',
            ],
            [
                'username' => 'agent2',
                'password' => 'password123',
                'first_name' => 'Fatma',
                'last_name' => 'Chahed',
                'email' => 'fatma.chahed@atb.tn',
                'role_id' => $agentRole->id,
                'agency_id' => $sfaxAgency->id,
                'status' => 'Active',
            ],
            [
                'username' => 'agent3',
                'password' => 'password123',
                'first_name' => 'Mohamed',
                'last_name' => 'Hammami',
                'email' => 'mohamed.hammami@atb.tn',
                'role_id' => $agentRole->id,
                'agency_id' => $sousseAgency->id,
                'status' => 'Active',
            ],
            [
                'username' => 'admin2',
                'password' => 'password123',
                'first_name' => 'Samia',
                'last_name' => 'Driss',
                'email' => 'samia.driss@atb.tn',
                'role_id' => $adminRole->id,
                'agency_id' => $sfaxAgency->id,
                'status' => 'Active',
            ],
        ];

        foreach ($users as $userData) {
            $password = $userData['password'];
            unset($userData['password']);
            
            User::firstOrCreate(
                ['username' => $userData['username']],
                array_merge($userData, ['password_hash' => bcrypt($password)])
            );
        }
    }
}
