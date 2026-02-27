<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\DeletePermissionAction;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Spatie\Permission\Models\Permission;

class DeletePermissionController extends Controller
{
    public function __construct(private DeletePermissionAction $action) {}

    /**
     * Delete a permission.
     */
    public function __invoke(Permission $permission): RedirectResponse
    {
        $this->action->handle($permission);

        return redirect()->route('admin.permissions.index')->with('status', 'permission-deleted');
    }
}
