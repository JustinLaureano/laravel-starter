<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class ShowRegisterPageController extends Controller
{
    /**
     * Show the registration page.
     */
    public function __invoke(): Response
    {
        return Inertia::render('Auth/Register');
    }
}
