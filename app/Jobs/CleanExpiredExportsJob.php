<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable as QueueableTrait;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;

class CleanExpiredExportsJob implements ShouldQueue
{
    use QueueableTrait;

    public int $tries = 3;

    public int $maxExceptions = 2;

    /** @var array<int, int> */
    public array $backoff = [10, 30, 60];

    public function handle(): void
    {
        $disk = Storage::disk('local');
        $threshold = now()->subDay();

        collect($disk->files('exports'))->each(function (string $file) use ($disk, $threshold): void {
            if (Carbon::createFromTimestamp($disk->lastModified($file))->lt($threshold)) {
                $disk->delete($file);
            }
        });
    }
}
