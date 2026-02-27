<?php

namespace App\Http\Controllers\Profile;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class ShowProfilePageController extends Controller
{
    /**
     * Show the user's profile page.
     */
    public function __invoke(): Response
    {
        return Inertia::render('Profile');
    }
}
