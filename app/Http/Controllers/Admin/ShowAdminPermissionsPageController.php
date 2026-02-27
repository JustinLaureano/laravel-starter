<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\PermissionResource;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;

class ShowAdminPermissionsPageController extends Controller
{
    /**
     * Show the permissions management page.
     */
    public function __invoke(): Response
    {
        return Inertia::render('Admin/Permissions/Index', [
            'permissions' => PermissionResource::collection(Permission::all()),
        ]);
    }
}
