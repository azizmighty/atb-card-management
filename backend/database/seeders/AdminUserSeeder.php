<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Role;
use App\Models\Agency;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        // Create admin role
        $adminRole = Role::firstOrCreate(
            ['code' => 'ADMIN'],
            [
                'name' => 'Administrateur',
                'description' => 'Accès complet au système'
            ]
        );

        // Create agency for admin
        $agency = Agency::firstOrCreate(
            ['code' => 'AG001'],
            [
                'name' => 'Agence Principale',
                'address' => 'Tunis',
                'city' => 'Tunis',
                'phone' => '+216 71 000 000',
                'manager' => 'System Admin',
                'status' => 'Active'
            ]
        );

        // Create admin user
        $admin = User::firstOrCreate(
            ['username' => 'admin'],
            [
                'password_hash' => bcrypt('admin123'),
                'first_name' => 'Admin',
                'last_name' => 'User',
                'email' => 'admin@atb.tn',
                'role_id' => $adminRole->id,
                'agency_id' => $agency->id,
                'status' => 'Active'
            ]
        );

        echo "Admin user created/updated successfully\n";
        echo "Username: admin\n";
        echo "Password: admin123\n";
    }
}
