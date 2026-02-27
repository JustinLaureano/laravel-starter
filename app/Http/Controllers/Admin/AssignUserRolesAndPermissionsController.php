<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\AssignUserRolesAndPermissionsAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\AssignUserRolesAndPermissionsRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;

class AssignUserRolesAndPermissionsController extends Controller
{
    public function __construct(private AssignUserRolesAndPermissionsAction $action) {}

    /**
     * Assign roles and permissions to a user.
     */
    public function __invoke(AssignUserRolesAndPermissionsRequest $request, User $user): RedirectResponse
    {
        $this->action->handle($user, $request->validated());

        return redirect()->route('admin.users.index')->with('status', 'user-updated');
    }
}
