<?php

namespace Tests\Feature\Commands;

use App\Jobs\CleanExpiredExportsJob;
use Illuminate\Support\Facades\Queue;
use Tests\TestCase;

class CleanExpiredExportsCommandTest extends TestCase
{
    public function test_command_dispatches_cleanup_job(): void
    {
        Queue::fake();

        $this->artisan('clean:exports')
            ->assertExitCode(0);

        Queue::assertPushed(CleanExpiredExportsJob::class);
    }
}
