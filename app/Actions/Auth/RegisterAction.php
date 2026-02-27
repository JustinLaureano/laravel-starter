<?php

namespace App\Actions\Auth;

use App\Mail\WelcomeEmail;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;

class RegisterAction
{
    /**
     * Create a new user and log them in.
     *
     * @param  array{name: string, email: string, password: string}  $data
     */
    public function handle(array $data, Request $request): User
    {
        $user = User::query()->create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $data['password'],
        ]);

        $user->settings()->create([
            'theme' => 'system',
            'language' => 'en',
        ]);

        Auth::login($user);

        $request->session()->regenerate();

        Mail::to($user)->send(new WelcomeEmail($user));

        return $user;
    }
}
