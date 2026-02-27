<?php

namespace App\Actions\Profile;

use App\Models\User;

class UpdateProfileAction
{
    /**
     * Update the user's profile information.
     *
     * @param  array{name: string}  $data
     */
    public function handle(User $user, array $data): User
    {
        $user->update(['name' => $data['name']]);

        return $user->fresh();
    }
}
