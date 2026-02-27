<?php

namespace App\Http\Controllers\Profile;

use App\Actions\Profile\UpdateProfileAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Profile\UpdateProfileRequest;
use Illuminate\Http\RedirectResponse;

class UpdateProfileController extends Controller
{
    public function __construct(private UpdateProfileAction $action) {}

    /**
     * Update the user's profile information.
     */
    public function __invoke(UpdateProfileRequest $request): RedirectResponse
    {
        $this->action->handle($request->user(), $request->validated());

        return redirect()->route('profile')->with('status', 'profile-updated');
    }
}
