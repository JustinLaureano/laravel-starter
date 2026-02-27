<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\ExportUsersAction;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ExportUsersController extends Controller
{
    public function __construct(private ExportUsersAction $action) {}

    public function __invoke(Request $request): JsonResponse
    {
        $this->action->handle($request->user());

        return response()->json(['status' => 'export-started']);
    }
}
