<?php

namespace App\Actions\Profile;

use App\Models\User;

class UpdatePasswordAction
{
    /**
     * Update the user's password.
     *
     * @param  array{password: string}  $data
     */
    public function handle(User $user, array $data): void
    {
        $user->update(['password' => $data['password']]);
    }
}
