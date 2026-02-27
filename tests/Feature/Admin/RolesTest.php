<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class RolesTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();

        $adminRole = Role::create(['name' => 'admin']);
        Permission::create(['name' => 'view-admin-dashboard']);
        Permission::create(['name' => 'manage-roles']);
        $adminRole->givePermissionTo('manage-roles');

        $this->admin = User::factory()->create();
        $this->admin->assignRole('admin');
    }

    public function test_admin_can_view_roles_page(): void
    {
        $response = $this->actingAs($this->admin)->get('/admin/roles');

        $response->assertStatus(200);
    }

    public function test_admin_can_create_a_role(): void
    {
        $response = $this->actingAs($this->admin)->post('/admin/roles', [
            'name' => 'editor',
            'permissions' => ['view-admin-dashboard'],
        ]);

        $response->assertRedirect('/admin/roles');
        $this->assertDatabaseHas('roles', ['name' => 'editor']);

        $role = Role::findByName('editor');
        $this->assertTrue($role->hasPermissionTo('view-admin-dashboard'));
    }

    public function test_admin_can_create_a_role_without_permissions(): void
    {
        $response = $this->actingAs($this->admin)->post('/admin/roles', [
            'name' => 'viewer',
        ]);

        $response->assertRedirect('/admin/roles');
        $this->assertDatabaseHas('roles', ['name' => 'viewer']);
    }

    public function test_admin_cannot_create_a_duplicate_role(): void
    {
        Role::create(['name' => 'editor']);

        $response = $this->actingAs($this->admin)->post('/admin/roles', [
            'name' => 'editor',
        ]);

        $response->assertSessionHasErrors('name');
    }

    public function test_admin_can_update_a_role(): void
    {
        $role = Role::create(['name' => 'editor']);

        $response = $this->actingAs($this->admin)->put("/admin/roles/{$role->id}", [
            'name' => 'senior-editor',
            'permissions' => ['manage-roles'],
        ]);

        $response->assertRedirect('/admin/roles');
        $this->assertDatabaseHas('roles', ['name' => 'senior-editor']);

        $role->refresh();
        $this->assertTrue($role->hasPermissionTo('manage-roles'));
    }

    public function test_admin_can_delete_a_role(): void
    {
        $role = Role::create(['name' => 'editor']);

        $response = $this->actingAs($this->admin)->delete("/admin/roles/{$role->id}");

        $response->assertRedirect('/admin/roles');
        $this->assertDatabaseMissing('roles', ['name' => 'editor']);
    }

    public function test_role_name_is_required(): void
    {
        $response = $this->actingAs($this->admin)->post('/admin/roles', [
            'name' => '',
        ]);

        $response->assertSessionHasErrors('name');
    }

    public function test_role_permissions_must_exist(): void
    {
        $response = $this->actingAs($this->admin)->post('/admin/roles', [
            'name' => 'editor',
            'permissions' => ['nonexistent-permission'],
        ]);

        $response->assertSessionHasErrors('permissions.0');
    }
}
