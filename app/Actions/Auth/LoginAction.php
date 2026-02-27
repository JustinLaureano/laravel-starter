<?php

namespace App\Actions\Auth;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;

class LoginAction
{
    private const int MAX_ATTEMPTS = 5;

    private const int DECAY_SECONDS = 60;

    /**
     * Attempt to authenticate the user with the given credentials.
     *
     * @param  array{email: string, password: string, remember?: bool}  $credentials
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function handle(array $credentials, Request $request): void
    {
        $key = $this->throttleKey($credentials['email'], $request);

        if (RateLimiter::tooManyAttempts($key, self::MAX_ATTEMPTS)) {
            throw ValidationException::withMessages([
                'email' => [__('auth.throttle', ['seconds' => RateLimiter::availableIn($key)])],
            ])->status(429);
        }

        $remember = $credentials['remember'] ?? false;

        if (! Auth::attempt([
            'email' => $credentials['email'],
            'password' => $credentials['password'],
        ], $remember)) {
            RateLimiter::hit($key, self::DECAY_SECONDS);

            throw ValidationException::withMessages([
                'email' => __('auth.failed'),
            ]);
        }

        RateLimiter::clear($key);

        $request->session()->regenerate();
    }

    private function throttleKey(string $email, Request $request): string
    {
        return 'login:'.strtolower($email).'|'.$request->ip();
    }
}
