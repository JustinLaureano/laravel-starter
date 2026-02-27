<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class ShowDashboardController extends Controller
{
    /**
     * Show the dashboard page.
     */
    public function __invoke(): Response
    {
        return Inertia::render('Dashboard');
    }
}
