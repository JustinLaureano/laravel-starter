<?php

namespace App\Console\Commands;

use App\Jobs\CleanExpiredExportsJob;
use Illuminate\Console\Command;

class CleanExpiredExportsCommand extends Command
{
    protected $signature = 'clean:exports';

    protected $description = 'Dispatch a queued job to delete export files older than 24 hours';

    public function handle(): void
    {
        CleanExpiredExportsJob::dispatch();
    }
}
