<?php

namespace Tests\Feature\Mail;

use App\Mail\WelcomeEmail;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class WelcomeEmailTest extends TestCase
{
    use RefreshDatabase;

    public function test_welcome_email_is_queued_on_registration(): void
    {
        Mail::fake();

        $this->post('/register', [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        Mail::assertQueued(WelcomeEmail::class, function (WelcomeEmail $mail) {
            return $mail->hasTo('jane@example.com')
                && $mail->user->name === 'Jane Doe';
        });
    }

    public function test_welcome_email_is_not_sent_on_failed_registration(): void
    {
        Mail::fake();

        $this->post('/register', [
            'name' => '',
            'email' => 'invalid',
            'password' => 'short',
            'password_confirmation' => 'mismatch',
        ]);

        Mail::assertNothingQueued();
    }
}
