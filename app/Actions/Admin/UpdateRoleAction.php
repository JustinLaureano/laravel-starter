<?php

namespace App\Actions\Admin;

use Spatie\Permission\Models\Role;

class UpdateRoleAction
{
    /**
     * Update a role's name and sync its permissions.
     *
     * @param  array{name: string, permissions?: array<int, string>}  $data
     */
    public function handle(Role $role, array $data): Role
    {
        $role->update(['name' => $data['name']]);
        $role->syncPermissions($data['permissions'] ?? []);

        return $role->fresh();
    }
}
