<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\UpdateRoleAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateRoleRequest;
use Illuminate\Http\RedirectResponse;
use Spatie\Permission\Models\Role;

class UpdateRoleController extends Controller
{
    public function __construct(private UpdateRoleAction $action) {}

    /**
     * Update an existing role.
     */
    public function __invoke(UpdateRoleRequest $request, Role $role): RedirectResponse
    {
        $this->action->handle($role, $request->validated());

        return redirect()->route('admin.roles.index')->with('status', 'role-updated');
    }
}
