# Laravel Starter

[![Laravel CI](https://github.com/JustinLaureano/laravel-starter/actions/workflows/tests.yml/badge.svg)](https://github.com/JustinLaureano/laravel-starter/actions/workflows/tests.yml)

## Tech Stack

### Backend

- PHP 8.5
- Laravel 12
- Inertia.js 2

### Frontend

- React 19
- TypeScript
- Tailwind CSS 4
- Vite 7
- shadcn/ui
- Radix UI
- Lucide React
- TanStack React Table

### Internationalization

- i18next
- react-i18next

### Infrastructure

- PostgreSQL 18
- Redis (cache and queue broker)
- Meilisearch (full-text search)
- Laravel Reverb (WebSockets)
- Mailpit (mail testing)
- Selenium (browser testing)

### Packages

- Laravel Horizon (queue dashboard)
- Spatie Laravel Permission (roles and permissions)
- Spatie Laravel Schedule Monitor

### Code Quality & Testing

- Laravel Pint (code formatting)
- Larastan / PHPStan (static analysis)
- PHPUnit

### Dev Environment

- Laravel Sail (Docker)

## Prerequisites

- Docker and Docker Compose
- Composer (for the initial install before Sail is available)

## Setup

```bash
git clone git@github.com:JustinLaureano/laravel-starter.git
cd laravel-starter
cp .env.example .env
composer install
./vendor/bin/sail up -d
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate
./vendor/bin/sail artisan db:seed
./vendor/bin/sail npm install
./vendor/bin/sail npm run build
```

## Local Development

Start the Docker containers first, then run the additional services you need in separate terminals.

```bash
./vendor/bin/sail up -d
```

The application is served at `http://localhost`.

### Vite Dev Server (HMR)

```bash
./vendor/bin/sail npm run dev
```

### Horizon (Queue Worker + Dashboard)

```bash
./vendor/bin/sail artisan horizon
```

Dashboard available at `http://localhost/horizon`.

### Reverb (WebSocket Server)

```bash
./vendor/bin/sail artisan reverb:start
```

### Scheduler

```bash
./vendor/bin/sail artisan schedule:work
```

### Log Tailing

```bash
./vendor/bin/sail artisan pail
```

### Stopping

```bash
./vendor/bin/sail down
```

## Useful Services

| Service              | URL                      |
| -------------------- | ------------------------ |
| App                  | http://localhost          |
| Horizon              | http://localhost/horizon  |
| Mailpit              | http://localhost:8025     |
| Meilisearch          | http://localhost:7700     |
## Running Tests

```bash
./vendor/bin/sail artisan test
```

## Code Quality

Format code with Pint:

```bash
./vendor/bin/sail pint
```

Run static analysis with PHPStan:

```bash
./vendor/bin/sail exec laravel.test ./vendor/bin/phpstan analyse
```
