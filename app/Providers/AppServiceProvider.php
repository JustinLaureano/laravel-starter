<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Password::defaults(function () {
            return app()->isProduction()
                ? Password::min(8)->mixedCase()->symbols()
                : Password::min(8);
        });

        RateLimiter::for('csv-export', function ($request) {
            return Limit::perMinute(3)->by($request->user()->id);
        });
    }
}
