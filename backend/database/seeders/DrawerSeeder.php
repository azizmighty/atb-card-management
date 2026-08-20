<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Drawer;
use App\Models\Cabinet;

class DrawerSeeder extends Seeder
{
    public function run(): void
    {
        $cabinets = Cabinet::all();

        foreach ($cabinets as $cabinet) {
            for ($i = 1; $i <= $cabinet->total_drawers; $i++) {
                Drawer::firstOrCreate(
                    [
                        'cabinet_id' => $cabinet->id,
                        'drawer_number' => $i
                    ],
                    [
                        'drawer_number' => $i,
                        'rows_count' => 5,
                        'cols_count' => 10
                    ]
                );
            }
        }
    }
}
