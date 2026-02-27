<?php

namespace App\Http\Controllers\Auth;

use App\Actions\Auth\RegisterAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use Illuminate\Http\RedirectResponse;

class RegisterController extends Controller
{
    public function __construct(private RegisterAction $action) {}

    /**
     * Handle a registration attempt.
     */
    public function __invoke(RegisterRequest $request): RedirectResponse
    {
        $this->action->handle($request->validated(), $request);

        return redirect()->intended(route('dashboard'));
    }
}
