<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class PermissionsTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();

        $adminRole = Role::create(['name' => 'admin']);
        Permission::create(['name' => 'manage-permissions']);
        $adminRole->givePermissionTo('manage-permissions');

        $this->admin = User::factory()->create();
        $this->admin->assignRole('admin');
    }

    public function test_admin_can_view_permissions_page(): void
    {
        $response = $this->actingAs($this->admin)->get('/admin/permissions');

        $response->assertStatus(200);
    }

    public function test_admin_can_create_a_permission(): void
    {
        $response = $this->actingAs($this->admin)->post('/admin/permissions', [
            'name' => 'publish-posts',
        ]);

        $response->assertRedirect('/admin/permissions');
        $this->assertDatabaseHas('permissions', ['name' => 'publish-posts']);
    }

    public function test_admin_cannot_create_a_duplicate_permission(): void
    {
        Permission::create(['name' => 'publish-posts']);

        $response = $this->actingAs($this->admin)->post('/admin/permissions', [
            'name' => 'publish-posts',
        ]);

        $response->assertSessionHasErrors('name');
    }

    public function test_admin_can_update_a_permission(): void
    {
        $permission = Permission::create(['name' => 'publish-posts']);

        $response = $this->actingAs($this->admin)->put("/admin/permissions/{$permission->id}", [
            'name' => 'create-posts',
        ]);

        $response->assertRedirect('/admin/permissions');
        $this->assertDatabaseHas('permissions', ['name' => 'create-posts']);
        $this->assertDatabaseMissing('permissions', ['name' => 'publish-posts']);
    }

    public function test_admin_can_delete_a_permission(): void
    {
        $permission = Permission::create(['name' => 'publish-posts']);

        $response = $this->actingAs($this->admin)->delete("/admin/permissions/{$permission->id}");

        $response->assertRedirect('/admin/permissions');
        $this->assertDatabaseMissing('permissions', ['name' => 'publish-posts']);
    }

    public function test_permission_name_is_required(): void
    {
        $response = $this->actingAs($this->admin)->post('/admin/permissions', [
            'name' => '',
        ]);

        $response->assertSessionHasErrors('name');
    }
}
