<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Cabinet;
use App\Models\Agency;

class CabinetSeeder extends Seeder
{
    public function run(): void
    {
        $tunisAgency = Agency::where('code', 'AG001')->first();
        $sfaxAgency = Agency::where('code', 'AG002')->first();
        $sousseAgency = Agency::where('code', 'AG003')->first();
        $gabesAgency = Agency::where('code', 'AG004')->first();
        $bizerteAgency = Agency::where('code', 'AG005')->first();

        $cabinets = [
            // Tunis Agency Cabinets
            ['agency_id' => $tunisAgency->id, 'code' => 'CAB-TN-01', 'name' => 'Armoire Principale A', 'total_drawers' => 5],
            ['agency_id' => $tunisAgency->id, 'code' => 'CAB-TN-02', 'name' => 'Armoire Principale B', 'total_drawers' => 5],
            
            // Sfax Agency Cabinets
            ['agency_id' => $sfaxAgency->id, 'code' => 'CAB-SF-01', 'name' => 'Armoire Sfax A', 'total_drawers' => 4],
            ['agency_id' => $sfaxAgency->id, 'code' => 'CAB-SF-02', 'name' => 'Armoire Sfax B', 'total_drawers' => 4],
            
            // Sousse Agency Cabinets
            ['agency_id' => $sousseAgency->id, 'code' => 'CAB-SO-01', 'name' => 'Armoire Sousse A', 'total_drawers' => 3],
            
            // Gabes Agency Cabinets
            ['agency_id' => $gabesAgency->id, 'code' => 'CAB-GB-01', 'name' => 'Armoire Gabès A', 'total_drawers' => 3],
            
            // Bizerte Agency Cabinets
            ['agency_id' => $bizerteAgency->id, 'code' => 'CAB-BZ-01', 'name' => 'Armoire Bizerte A', 'total_drawers' => 3],
        ];

        foreach ($cabinets as $cabinet) {
            Cabinet::firstOrCreate(
                [
                    'agency_id' => $cabinet['agency_id'],
                    'code' => $cabinet['code']
                ],
                $cabinet
            );
        }
    }
}
