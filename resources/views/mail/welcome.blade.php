<x-mail::message>
# Welcome, {{ $user->name }}!

Thank you for creating an account with **{{ config('app.name') }}**. We're excited to have you on board.

<x-mail::button :url="url('/dashboard')">
Visit Your Dashboard
</x-mail::button>

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
