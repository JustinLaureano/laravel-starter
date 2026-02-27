<?php

namespace App\Actions\Admin;

use App\Jobs\ExportUsersJob;
use App\Models\User;

class ExportUsersAction
{
    /**
     * Dispatch a queued job to export all users as CSV.
     */
    public function handle(User $requestedBy): void
    {
        ExportUsersJob::dispatch($requestedBy);
    }
}
