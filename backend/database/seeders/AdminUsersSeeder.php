<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUsersSeeder extends Seeder
{
    /**
     * Seed three additional admin users for the Filament panel.
     * Uses updateOrCreate so re-running the seeder is safe.
     */
    public function run(): void
    {
        $admins = [
            ['name' => 'Admin One',   'email' => 'admin1@osp.com'],
            ['name' => 'Admin Two',   'email' => 'admin2@osp.com'],
            ['name' => 'Admin Three', 'email' => 'admin3@osp.com'],
        ];

        foreach ($admins as $admin) {
            User::updateOrCreate(
                ['email' => $admin['email']],
                [
                    'name'              => $admin['name'],
                    'password'          => Hash::make('password123'),
                    'email_verified_at' => now(),
                ],
            );
        }
    }
}
