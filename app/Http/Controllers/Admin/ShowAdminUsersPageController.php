<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\AdminUserResource;
use App\Queries\AdminUserTableQuery;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ShowAdminUsersPageController extends Controller
{
    public function __construct(private AdminUserTableQuery $query) {}

    /**
     * Show the users management page.
     */
    public function __invoke(Request $request): Response|JsonResponse
    {
        $users = $this->query->handle($request);

        $filters = [
            'search' => $request->string('search', '')->toString(),
            'sort' => $request->string('sort', 'created_at')->toString(),
            'direction' => $request->string('direction', 'desc')->toString(),
            'per_page' => (int) $request->input('per_page', 10),
        ];

        if ($request->expectsJson()) {
            return AdminUserResource::collection($users)
                ->additional(['filters' => $filters])
                ->response();
        }

        return Inertia::render('Admin/Users/Index', [
            'users' => $users->through(fn ($user) => (new AdminUserResource($user))->resolve()),
            'filters' => $filters,
        ]);
    }
}
