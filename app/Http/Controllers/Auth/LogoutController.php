<?php

namespace App\Http\Controllers\Auth;

use App\Actions\Auth\LogoutAction;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class LogoutController extends Controller
{
    public function __construct(private LogoutAction $action) {}

    /**
     * Log the user out.
     */
    public function __invoke(Request $request): RedirectResponse
    {
        $this->action->handle($request);

        return redirect()->route('login');
    }
}
