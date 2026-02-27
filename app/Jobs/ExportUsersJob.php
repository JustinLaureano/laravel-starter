<?php

namespace App\Jobs;

use App\Events\UserExportFailed;
use App\Events\UserExportReady;
use App\Models\User;
use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable as QueueableTrait;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Storage;
use Throwable;

class ExportUsersJob implements ShouldBeUnique, ShouldQueue
{
    use QueueableTrait, SerializesModels;

    public int $tries = 3;

    public int $maxExceptions = 2;

    /** @var array<int, int> */
    public array $backoff = [10, 30, 60];

    public function __construct(public User $requestedBy) {}

    public function uniqueId(): int
    {
        return $this->requestedBy->id;
    }

    public function handle(): void
    {
        $users = User::query()
            ->with('roles')
            ->orderBy('id')
            ->get();

        $filename = sprintf('exports/users-%d-%d.csv', $this->requestedBy->id, now()->timestamp);

        $handle = fopen('php://temp', 'r+');
        fputcsv($handle, ['ID', 'Name', 'Email', 'Roles', 'Created At']);

        foreach ($users as $user) {
            fputcsv($handle, [
                $user->id,
                $user->name,
                $user->email,
                $user->roles->pluck('name')->implode(', '),
                $user->created_at->toDateTimeString(),
            ]);
        }

        rewind($handle);
        Storage::disk('local')->put($filename, stream_get_contents($handle));
        fclose($handle);

        UserExportReady::dispatch($this->requestedBy, $filename);
    }

    public function failed(Throwable $exception): void
    {
        UserExportFailed::dispatch($this->requestedBy, $exception->getMessage());
    }
}
