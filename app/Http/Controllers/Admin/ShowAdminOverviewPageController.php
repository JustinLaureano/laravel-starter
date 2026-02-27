<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\AdminUserResource;
use App\Queries\AdminUserTableQuery;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ShowAdminOverviewPageController extends Controller
{
    public function __construct(private AdminUserTableQuery $query) {}

    /**
     * Show the admin overview page with a paginated user table.
     */
    public function __invoke(Request $request): Response
    {
        $users = $this->query->handle($request);

        return Inertia::render('Admin/Index', [
            'users' => $users->through(fn ($user) => (new AdminUserResource($user))->resolve()),
            'filters' => [
                'filter_name' => $request->string('filter_name', '')->toString(),
                'filter_email' => $request->string('filter_email', '')->toString(),
                'sort' => $request->string('sort', 'created_at')->toString(),
                'direction' => $request->string('direction', 'desc')->toString(),
                'per_page' => (int) $request->input('per_page', 10),
            ],
        ]);
    }
}
