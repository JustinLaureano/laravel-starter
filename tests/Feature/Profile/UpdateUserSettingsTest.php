<?php

namespace Tests\Feature\Profile;

use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UpdateUserSettingsTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(RolesAndPermissionsSeeder::class);
    }

    public function test_user_can_update_theme(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $response = $this->actingAs($user)->put('/profile/settings', [
            'theme' => 'dark',
            'language' => 'en',
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('status', 'settings-updated');
        $this->assertDatabaseHas('user_settings', [
            'user_id' => $user->id,
            'theme' => 'dark',
            'language' => 'en',
        ]);
    }

    public function test_user_can_update_language(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $response = $this->actingAs($user)->put('/profile/settings', [
            'theme' => 'system',
            'language' => 'es',
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('status', 'settings-updated');
        $this->assertDatabaseHas('user_settings', [
            'user_id' => $user->id,
            'theme' => 'system',
            'language' => 'es',
        ]);
    }

    public function test_theme_must_be_valid(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $response = $this->actingAs($user)->put('/profile/settings', [
            'theme' => 'invalid',
            'language' => 'en',
        ]);

        $response->assertSessionHasErrors('theme');
    }

    public function test_language_must_be_valid(): void
    {
        $user = User::factory()->create();
        $user->assignRole('user');

        $response = $this->actingAs($user)->put('/profile/settings', [
            'theme' => 'light',
            'language' => 'fr',
        ]);

        $response->assertSessionHasErrors('language');
    }
}
