<?php

namespace App\Http\Controllers\Profile;

use App\Actions\Profile\UpdateUserSettingsAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Profile\UpdateUserSettingsRequest;
use Illuminate\Http\RedirectResponse;

class UpdateUserSettingsController extends Controller
{
    public function __construct(private UpdateUserSettingsAction $action) {}

    /**
     * Update the user's settings (theme, language).
     */
    public function __invoke(UpdateUserSettingsRequest $request): RedirectResponse
    {
        $this->action->handle($request->user(), $request->validated());

        return back()->with('status', 'settings-updated');
    }
}
