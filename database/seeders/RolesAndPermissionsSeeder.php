<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        $permissions = [
            'view-admin-dashboard',
            'manage-roles',
            'manage-permissions',
            'manage-users',
            'view-users',
            'edit-profile',
        ];

        foreach ($permissions as $permission) {
            Permission::findOrCreate($permission);
        }

        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        $adminRole = Role::findOrCreate('admin');
        $adminRole->syncPermissions($permissions);

        $userRole = Role::findOrCreate('user');
        $userRole->syncPermissions(['edit-profile']);
    }
}
