<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\DeleteRoleAction;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Spatie\Permission\Models\Role;

class DeleteRoleController extends Controller
{
    public function __construct(private DeleteRoleAction $action) {}

    /**
     * Delete a role.
     */
    public function __invoke(Role $role): RedirectResponse
    {
        $this->action->handle($role);

        return redirect()->route('admin.roles.index')->with('status', 'role-deleted');
    }
}
