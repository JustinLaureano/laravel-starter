<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Artisan;

class ScoutImportSeeder extends Seeder
{
    public function run(): void
    {
        Artisan::call('scout:import', ['model' => User::class]);
    }
}
