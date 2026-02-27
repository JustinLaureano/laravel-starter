<?php

namespace Tests\Feature\Admin;

use App\Jobs\ExportUsersJob;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class ExportUsersControllerTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Role::create(['name' => 'admin']);
        Role::create(['name' => 'user']);
    }

    public function test_admin_can_start_export(): void
    {
        Queue::fake();

        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $response = $this->actingAs($admin)->postJson('/admin/users/export');

        $response->assertOk();
        $response->assertJson(['status' => 'export-started']);

        Queue::assertPushed(ExportUsersJob::class, function (ExportUsersJob $job) use ($admin) {
            return $job->requestedBy->id === $admin->id;
        });
    }

    public function test_non_admin_cannot_start_export(): void
    {
        Queue::fake();

        $user = User::factory()->create();
        $user->assignRole('user');

        $response = $this->actingAs($user)->postJson('/admin/users/export');

        $response->assertStatus(403);
        Queue::assertNothingPushed();
    }

    public function test_guest_cannot_start_export(): void
    {
        $response = $this->postJson('/admin/users/export');

        $response->assertUnauthorized();
    }

    public function test_admin_can_download_export(): void
    {
        Storage::fake('local');

        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $filename = sprintf('exports/users-%d-%d.csv', $admin->id, now()->timestamp);
        Storage::disk('local')->put($filename, "ID,Name,Email\n1,Test,test@example.com\n");

        $response = $this->actingAs($admin)->get('/admin/users/export/download');

        $response->assertOk();
        $response->assertDownload('users-export.csv');
    }

    public function test_download_returns_404_when_no_export_exists(): void
    {
        Storage::fake('local');

        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $response = $this->actingAs($admin)->get('/admin/users/export/download');

        $response->assertNotFound();
    }

    public function test_non_admin_cannot_download_export(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $response = $this->actingAs($user)->get('/admin/users/export/download');

        $response->assertStatus(403);
    }

    public function test_export_rate_limited_to_three_per_minute(): void
    {
        Queue::fake();

        $admin = User::factory()->create();
        $admin->assignRole('admin');

        for ($i = 0; $i < 3; $i++) {
            $this->actingAs($admin)
                ->postJson('/admin/users/export')
                ->assertOk();
        }

        $this->actingAs($admin)
            ->postJson('/admin/users/export')
            ->assertStatus(429);
    }
}
