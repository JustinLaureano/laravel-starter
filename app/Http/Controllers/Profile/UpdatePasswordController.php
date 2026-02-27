<?php

namespace App\Http\Controllers\Profile;

use App\Actions\Profile\UpdatePasswordAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Profile\UpdatePasswordRequest;
use Illuminate\Http\RedirectResponse;

class UpdatePasswordController extends Controller
{
    public function __construct(private UpdatePasswordAction $action) {}

    /**
     * Update the user's password.
     */
    public function __invoke(UpdatePasswordRequest $request): RedirectResponse
    {
        $this->action->handle($request->user(), $request->validated());

        return redirect()->route('profile')->with('status', 'password-updated');
    }
}
