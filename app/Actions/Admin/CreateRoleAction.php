<?php

namespace App\Actions\Admin;

use Spatie\Permission\Contracts\Role as RoleContract;
use Spatie\Permission\Models\Role;

class CreateRoleAction
{
    /**
     * Create a new role and sync its permissions.
     *
     * @param  array{name: string, permissions?: array<int, string>}  $data
     */
    public function handle(array $data): RoleContract
    {
        $role = Role::create(['name' => $data['name']]);

        if (! empty($data['permissions'])) {
            $role->syncPermissions($data['permissions']);
        }

        return $role;
    }
}
