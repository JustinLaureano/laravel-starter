<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\CreatePermissionAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePermissionRequest;
use Illuminate\Http\RedirectResponse;

class CreatePermissionController extends Controller
{
    public function __construct(private CreatePermissionAction $action) {}

    /**
     * Create a new permission.
     */
    public function __invoke(StorePermissionRequest $request): RedirectResponse
    {
        $this->action->handle($request->validated());

        return redirect()->route('admin.permissions.index')->with('status', 'permission-created');
    }
}
