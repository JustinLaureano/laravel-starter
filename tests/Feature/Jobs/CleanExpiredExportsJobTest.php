<?php

namespace Tests\Feature\Jobs;

use App\Jobs\CleanExpiredExportsJob;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class CleanExpiredExportsJobTest extends TestCase
{
    public function test_deletes_export_files_older_than_one_day(): void
    {
        Storage::fake('local');
        $disk = Storage::disk('local');

        $disk->put('exports/users-1-1000000.csv', 'old content');
        $disk->put('exports/users-2-9999999.csv', 'recent content');

        Carbon::setTestNow(now());

        touch($disk->path('exports/users-1-1000000.csv'), now()->subHours(25)->timestamp);
        touch($disk->path('exports/users-2-9999999.csv'), now()->subHours(2)->timestamp);

        (new CleanExpiredExportsJob)->handle();

        $disk->assertMissing('exports/users-1-1000000.csv');
        $disk->assertExists('exports/users-2-9999999.csv');
    }

    public function test_keeps_files_exactly_one_day_old(): void
    {
        Storage::fake('local');
        $disk = Storage::disk('local');

        $disk->put('exports/users-1-1000000.csv', 'content');

        Carbon::setTestNow(now());
        touch($disk->path('exports/users-1-1000000.csv'), now()->subDay()->timestamp);

        (new CleanExpiredExportsJob)->handle();

        $disk->assertMissing('exports/users-1-1000000.csv');
    }

    public function test_handles_empty_exports_directory(): void
    {
        Storage::fake('local');

        (new CleanExpiredExportsJob)->handle();

        $this->assertEmpty(Storage::disk('local')->files('exports'));
    }

    public function test_only_deletes_from_exports_directory(): void
    {
        Storage::fake('local');
        $disk = Storage::disk('local');

        $disk->put('other/report.csv', 'should stay');

        Carbon::setTestNow(now());
        touch($disk->path('other/report.csv'), now()->subDays(5)->timestamp);

        (new CleanExpiredExportsJob)->handle();

        $disk->assertExists('other/report.csv');
    }
}
