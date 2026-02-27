<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\RoleResource;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class ShowAdminRolesPageController extends Controller
{
    /**
     * Show the roles management page.
     */
    public function __invoke(): Response
    {
        return Inertia::render('Admin/Roles/Index', [
            'roles' => RoleResource::collection(Role::with('permissions')->get()),
            'availablePermissions' => Permission::pluck('name')->toArray(),
        ]);
    }
}
