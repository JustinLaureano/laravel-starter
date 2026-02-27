<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\AdminUserDetailResource;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class ShowAdminUserDetailPageController extends Controller
{
    /**
     * Show the admin user detail page.
     */
    public function __invoke(User $user): Response
    {
        $user->load(['roles', 'permissions']);

        return Inertia::render('Admin/Users/Show', [
            'user' => new AdminUserDetailResource($user),
            'availableRoles' => Role::pluck('name')->toArray(),
            'availablePermissions' => Permission::pluck('name')->toArray(),
        ]);
    }
}
