<?php

namespace App\Actions\Profile;

use App\Models\User;
use App\Models\UserSetting;

class UpdateUserSettingsAction
{
    /**
     * Update or create the user's settings.
     *
     * @param  array{theme: string, language: string}  $data
     */
    public function handle(User $user, array $data): UserSetting
    {
        /** @var UserSetting */
        return $user->settings()->updateOrCreate(
            ['user_id' => $user->id],
            [
                'theme' => $data['theme'],
                'language' => $data['language'],
            ]
        );
    }
}
