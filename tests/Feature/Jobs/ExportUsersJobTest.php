<?php

namespace Tests\Feature\Jobs;

use App\Events\UserExportFailed;
use App\Events\UserExportReady;
use App\Jobs\ExportUsersJob;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class ExportUsersJobTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Role::create(['name' => 'admin']);
    }

    public function test_job_generates_csv_file(): void
    {
        Storage::fake('local');
        Event::fake();

        $admin = User::factory()->create();
        $admin->assignRole('admin');

        User::factory()->count(3)->create();

        (new ExportUsersJob($admin))->handle();

        $files = Storage::disk('local')->files('exports');
        $this->assertCount(1, $files);
        $this->assertStringStartsWith('exports/users-'.$admin->id.'-', $files[0]);

        $content = Storage::disk('local')->get($files[0]);
        $this->assertStringContainsString('ID,Name,Email,Roles,"Created At"', $content);
        $this->assertStringContainsString($admin->email, $content);
    }

    public function test_job_broadcasts_ready_event(): void
    {
        Storage::fake('local');
        Event::fake();

        $admin = User::factory()->create();

        (new ExportUsersJob($admin))->handle();

        Event::assertDispatched(UserExportReady::class, function (UserExportReady $event) use ($admin) {
            return $event->user->id === $admin->id
                && str_starts_with($event->filename, 'exports/users-');
        });
    }

    public function test_failed_method_broadcasts_failed_event(): void
    {
        Event::fake();

        $admin = User::factory()->create();

        $job = new ExportUsersJob($admin);
        $job->failed(new \RuntimeException('Something went wrong'));

        Event::assertDispatched(UserExportFailed::class, function (UserExportFailed $event) use ($admin) {
            return $event->user->id === $admin->id
                && $event->message === 'Something went wrong';
        });
    }

    public function test_unique_id_returns_user_id(): void
    {
        $admin = User::factory()->create();

        $job = new ExportUsersJob($admin);

        $this->assertEquals($admin->id, $job->uniqueId());
    }
}
