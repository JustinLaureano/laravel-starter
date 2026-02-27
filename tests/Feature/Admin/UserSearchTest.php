<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class UserSearchTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();

        $adminRole = Role::create(['name' => 'admin']);
        Role::create(['name' => 'user']);
        Permission::create(['name' => 'manage-users']);
        Permission::create(['name' => 'manage-roles']);
        Permission::create(['name' => 'manage-permissions']);
        $adminRole->givePermissionTo(['manage-users', 'manage-roles', 'manage-permissions']);

        $this->admin = User::factory()->create(['name' => 'Admin User', 'email' => 'admin@example.com']);
        $this->admin->assignRole('admin');
    }

    public function test_search_by_name_returns_matching_users(): void
    {
        User::factory()->create(['name' => 'Alice Johnson', 'email' => 'alice@example.com']);
        User::factory()->create(['name' => 'Bob Smith', 'email' => 'bob@example.com']);

        $response = $this->actingAs($this->admin)->get('/admin/users?search=Alice');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Admin/Users/Index', false)
            ->has('users.data', 1)
            ->where('users.data.0.name', 'Alice Johnson')
        );
    }

    public function test_search_by_email_returns_matching_users(): void
    {
        User::factory()->create(['name' => 'Alice Johnson', 'email' => 'alice@widgets.com']);
        User::factory()->create(['name' => 'Bob Smith', 'email' => 'bob@example.com']);

        $response = $this->actingAs($this->admin)->get('/admin/users?search=widgets');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Admin/Users/Index', false)
            ->has('users.data', 1)
            ->where('users.data.0.email', 'alice@widgets.com')
        );
    }

    public function test_empty_search_returns_all_users(): void
    {
        User::factory()->count(3)->create();

        $response = $this->actingAs($this->admin)->get('/admin/users');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Admin/Users/Index', false)
            ->has('users.data', 4)
        );
    }

    public function test_search_with_sorting_works(): void
    {
        User::factory()->create(['name' => 'Alice Johnson', 'email' => 'alice@example.com']);
        User::factory()->create(['name' => 'Amy Anderson', 'email' => 'amy@example.com']);

        $response = $this->actingAs($this->admin)->get('/admin/users?search=A&sort=name&direction=asc');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Admin/Users/Index', false)
            ->where('filters.sort', 'name')
            ->where('filters.direction', 'asc')
        );
    }

    public function test_search_with_pagination_works(): void
    {
        User::factory()->count(15)->create();

        $response = $this->actingAs($this->admin)->get('/admin/users?per_page=10');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Admin/Users/Index', false)
            ->has('users.data', 10)
            ->where('users.last_page', 2)
        );
    }

    public function test_search_filter_is_passed_back_to_frontend(): void
    {
        $response = $this->actingAs($this->admin)->get('/admin/users?search=test');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Admin/Users/Index', false)
            ->where('filters.search', 'test')
        );
    }
}
