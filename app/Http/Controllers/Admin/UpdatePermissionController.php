<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\UpdatePermissionAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdatePermissionRequest;
use Illuminate\Http\RedirectResponse;
use Spatie\Permission\Models\Permission;

class UpdatePermissionController extends Controller
{
    public function __construct(private UpdatePermissionAction $action) {}

    /**
     * Update an existing permission.
     */
    public function __invoke(UpdatePermissionRequest $request, Permission $permission): RedirectResponse
    {
        $this->action->handle($permission, $request->validated());

        return redirect()->route('admin.permissions.index')->with('status', 'permission-updated');
    }
}
