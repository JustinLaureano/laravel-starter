<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class AdminAuthorizationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Role::create(['name' => 'admin']);
        Role::create(['name' => 'user']);
    }

    public function test_guest_cannot_access_admin_routes(): void
    {
        $this->get('/admin/roles')->assertRedirect('/login');
        $this->get('/admin/permissions')->assertRedirect('/login');
        $this->get('/admin/users')->assertRedirect('/login');
    }

    public function test_non_admin_user_cannot_access_admin_roles_page(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $this->actingAs($user)->get('/admin/roles')->assertStatus(403);
    }

    public function test_non_admin_user_cannot_access_admin_permissions_page(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $this->actingAs($user)->get('/admin/permissions')->assertStatus(403);
    }

    public function test_non_admin_user_cannot_access_admin_users_page(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $this->actingAs($user)->get('/admin/users')->assertStatus(403);
    }

    public function test_non_admin_user_cannot_create_roles(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $this->actingAs($user)->post('/admin/roles', ['name' => 'editor'])->assertStatus(403);
    }

    public function test_non_admin_user_cannot_create_permissions(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $this->actingAs($user)->post('/admin/permissions', ['name' => 'test'])->assertStatus(403);
    }

    public function test_non_admin_user_cannot_update_user_roles(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $target = User::factory()->create();

        $this->actingAs($user)->put("/admin/users/{$target->id}", [
            'roles' => ['admin'],
        ])->assertStatus(403);
    }

    public function test_admin_can_access_admin_routes(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $this->actingAs($admin)->get('/admin/roles')->assertStatus(200);
        $this->actingAs($admin)->get('/admin/permissions')->assertStatus(200);
        $this->actingAs($admin)->get('/admin/users')->assertStatus(200);
    }

    public function test_permissions_are_shared_via_inertia(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $response = $this->actingAs($admin)->get('/dashboard');

        $response->assertStatus(200);
        $response->assertInertia(
            fn ($page) => $page->has('auth.permissions')
        );
    }

    public function test_user_without_role_cannot_access_admin_routes(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->get('/admin/roles')->assertStatus(403);
        $this->actingAs($user)->get('/admin/permissions')->assertStatus(403);
        $this->actingAs($user)->get('/admin/users')->assertStatus(403);
    }
}
