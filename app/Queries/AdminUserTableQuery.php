<?php

namespace App\Queries;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;

class AdminUserTableQuery
{
    /**
     * Allowed columns for sorting.
     *
     * @var array<int, string>
     */
    private const array SORTABLE_COLUMNS = ['name', 'email', 'created_at'];

    /**
     * Build a searchable, sortable, paginated user query.
     *
     * @return LengthAwarePaginator<int, User>
     */
    public function handle(Request $request): LengthAwarePaginator
    {
        $search = $request->string('search', '')->toString();

        $sortColumn = $request->string('sort', 'created_at')->toString();
        $sortDirection = $request->string('direction', 'desc')->toString();

        if (! in_array($sortColumn, self::SORTABLE_COLUMNS, true)) {
            $sortColumn = 'created_at';
        }

        if (! in_array($sortDirection, ['asc', 'desc'], true)) {
            $sortDirection = 'desc';
        }

        $perPage = (int) $request->input('per_page', 10);
        $perPage = in_array($perPage, [10, 25, 50], true) ? $perPage : 10;

        return User::search($search)
            ->query(fn (Builder $query) => $query
                ->with(['roles', 'permissions'])
                ->orderBy($sortColumn, $sortDirection))
            ->paginate($perPage)
            ->withQueryString();
    }
}
