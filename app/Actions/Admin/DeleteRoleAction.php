<?php

namespace App\Actions\Admin;

use Spatie\Permission\Models\Role;

class DeleteRoleAction
{
    /**
     * Delete a role.
     */
    public function handle(Role $role): void
    {
        $role->delete();
    }
}
