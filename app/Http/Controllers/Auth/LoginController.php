<?php

namespace App\Http\Controllers\Auth;

use App\Actions\Auth\LoginAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;

class LoginController extends Controller
{
    public function __construct(private LoginAction $action) {}

    /**
     * Handle a login attempt.
     */
    public function __invoke(LoginRequest $request): RedirectResponse
    {
        $this->action->handle($request->validated(), $request);

        return redirect()->intended(route('dashboard'));
    }
}
