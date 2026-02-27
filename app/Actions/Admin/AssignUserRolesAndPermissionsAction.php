<?php

namespace App\Actions\Admin;

use App\Models\User;

class AssignUserRolesAndPermissionsAction
{
    /**
     * Sync roles and direct permissions on a user.
     *
     * @param  array{roles?: array<int, string>, permissions?: array<int, string>}  $data
     */
    public function handle(User $user, array $data): void
    {
        $user->syncRoles($data['roles'] ?? []);
        $user->syncPermissions($data['permissions'] ?? []);
        $user->fresh();
    }
}
