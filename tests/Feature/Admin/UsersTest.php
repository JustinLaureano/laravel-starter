<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class UsersTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();

        $adminRole = Role::create(['name' => 'admin']);
        Role::create(['name' => 'user']);
        Permission::create(['name' => 'edit-profile']);
        Permission::create(['name' => 'manage-users']);
        Permission::create(['name' => 'manage-roles']);
        Permission::create(['name' => 'manage-permissions']);
        $adminRole->givePermissionTo(['manage-users', 'manage-roles', 'manage-permissions']);

        $this->admin = User::factory()->create();
        $this->admin->assignRole('admin');
    }

    public function test_admin_can_view_users_page(): void
    {
        $response = $this->actingAs($this->admin)->get('/admin/users');

        $response->assertStatus(200);
    }

    public function test_admin_can_assign_roles_to_a_user(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($this->admin)->put("/admin/users/{$user->id}", [
            'roles' => ['user'],
            'permissions' => [],
        ]);

        $response->assertRedirect('/admin/users');
        $this->assertTrue($user->fresh()->hasRole('user'));
    }

    public function test_admin_can_assign_direct_permissions_to_a_user(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($this->admin)->put("/admin/users/{$user->id}", [
            'roles' => [],
            'permissions' => ['edit-profile'],
        ]);

        $response->assertRedirect('/admin/users');
        $this->assertTrue($user->fresh()->hasDirectPermission('edit-profile'));
    }

    public function test_admin_can_assign_both_roles_and_permissions(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($this->admin)->put("/admin/users/{$user->id}", [
            'roles' => ['user'],
            'permissions' => ['manage-users'],
        ]);

        $response->assertRedirect('/admin/users');

        $user->refresh();
        $this->assertTrue($user->hasRole('user'));
        $this->assertTrue($user->hasDirectPermission('manage-users'));
    }

    public function test_admin_can_remove_roles_from_a_user(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $response = $this->actingAs($this->admin)->put("/admin/users/{$user->id}", [
            'roles' => [],
            'permissions' => [],
        ]);

        $response->assertRedirect('/admin/users');
        $this->assertFalse($user->fresh()->hasRole('user'));
    }

    public function test_roles_must_exist(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($this->admin)->put("/admin/users/{$user->id}", [
            'roles' => ['nonexistent-role'],
        ]);

        $response->assertSessionHasErrors('roles.0');
    }

    public function test_permissions_must_exist(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($this->admin)->put("/admin/users/{$user->id}", [
            'permissions' => ['nonexistent-permission'],
        ]);

        $response->assertSessionHasErrors('permissions.0');
    }
}
