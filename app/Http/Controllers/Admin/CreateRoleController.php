<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\CreateRoleAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreRoleRequest;
use Illuminate\Http\RedirectResponse;

class CreateRoleController extends Controller
{
    public function __construct(private CreateRoleAction $action) {}

    /**
     * Create a new role.
     */
    public function __invoke(StoreRoleRequest $request): RedirectResponse
    {
        $this->action->handle($request->validated());

        return redirect()->route('admin.roles.index')->with('status', 'role-created');
    }
}
