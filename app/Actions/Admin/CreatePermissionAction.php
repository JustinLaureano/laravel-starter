<?php

namespace App\Actions\Admin;

use Spatie\Permission\Contracts\Permission as PermissionContract;
use Spatie\Permission\Models\Permission;

class CreatePermissionAction
{
    /**
     * Create a new permission.
     *
     * @param  array{name: string}  $data
     */
    public function handle(array $data): PermissionContract
    {
        return Permission::create(['name' => $data['name']]);
    }
}
