<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    /** @var list<string> */
    protected array $supportedLocales = ['en', 'es'];

    public function handle(Request $request, Closure $next): Response
    {
        /** @var User|null $user */
        $user = $request->user();

        $locale = $user?->settings->language
            ?? $request->session()->get('locale', config('app.locale'));

        if (in_array($locale, $this->supportedLocales, true)) {
            app()->setLocale($locale);
        }

        return $next($request);
    }
}
