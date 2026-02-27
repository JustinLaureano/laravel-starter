<?php

namespace App\Actions\Admin;

use Spatie\Permission\Models\Permission;

class UpdatePermissionAction
{
    /**
     * Update a permission's name.
     *
     * @param  array{name: string}  $data
     */
    public function handle(Permission $permission, array $data): Permission
    {
        $permission->update(['name' => $data['name']]);

        return $permission->fresh();
    }
}
