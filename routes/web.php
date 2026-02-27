<?php

use App\Http\Controllers\Admin\AssignUserRolesAndPermissionsController;
use App\Http\Controllers\Admin\CreatePermissionController;
use App\Http\Controllers\Admin\CreateRoleController;
use App\Http\Controllers\Admin\DeletePermissionController;
use App\Http\Controllers\Admin\DeleteRoleController;
use App\Http\Controllers\Admin\DownloadUsersExportController;
use App\Http\Controllers\Admin\ExportUsersController;
use App\Http\Controllers\Admin\ShowAdminOverviewPageController;
use App\Http\Controllers\Admin\ShowAdminPermissionsPageController;
use App\Http\Controllers\Admin\ShowAdminRolesPageController;
use App\Http\Controllers\Admin\ShowAdminUserDetailPageController;
use App\Http\Controllers\Admin\ShowAdminUsersPageController;
use App\Http\Controllers\Admin\UpdatePermissionController;
use App\Http\Controllers\Admin\UpdateRoleController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\LogoutController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\Auth\ShowDashboardController;
use App\Http\Controllers\Auth\ShowLoginPageController;
use App\Http\Controllers\Auth\ShowRegisterPageController;
use App\Http\Controllers\Profile\ShowProfilePageController;
use App\Http\Controllers\Profile\UpdatePasswordController;
use App\Http\Controllers\Profile\UpdateProfileController;
use App\Http\Controllers\Profile\UpdateUserSettingsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

Route::post('/locale', function (Request $request) {
    $locale = $request->validate([
        'locale' => ['required', 'string', 'in:en,es'],
    ])['locale'];

    $request->session()->put('locale', $locale);

    return back();
})->name('locale.update');

Route::middleware('guest')->group(function () {
    Route::get('/login', ShowLoginPageController::class)->name('login');
    Route::post('/login', LoginController::class)->name('login.store');
    Route::get('/register', ShowRegisterPageController::class)->name('register');
    Route::post('/register', RegisterController::class)->name('register.store');
});

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', ShowDashboardController::class)->name('dashboard');
    Route::post('/logout', LogoutController::class)->name('logout');
    Route::get('/profile', ShowProfilePageController::class)->name('profile');
    Route::put('/profile', UpdateProfileController::class)->name('profile.update');
    Route::put('/profile/password', UpdatePasswordController::class)->name('profile.password.update');
    Route::put('/profile/settings', UpdateUserSettingsController::class)->name('profile.settings.update');

    Route::middleware('role:admin')->prefix('admin')->name('admin.')->group(function () {
        Route::get('/', ShowAdminOverviewPageController::class)->name('overview');

        Route::get('/roles', ShowAdminRolesPageController::class)->name('roles.index');
        Route::post('/roles', CreateRoleController::class)->name('roles.store');
        Route::put('/roles/{role}', UpdateRoleController::class)->name('roles.update');
        Route::delete('/roles/{role}', DeleteRoleController::class)->name('roles.destroy');

        Route::get('/permissions', ShowAdminPermissionsPageController::class)->name('permissions.index');
        Route::post('/permissions', CreatePermissionController::class)->name('permissions.store');
        Route::put('/permissions/{permission}', UpdatePermissionController::class)->name('permissions.update');
        Route::delete('/permissions/{permission}', DeletePermissionController::class)->name('permissions.destroy');

        Route::middleware('throttle:csv-export')->group(function () {
            Route::post('/users/export', ExportUsersController::class)->name('users.export');
        });

        Route::get('/users/export/download', DownloadUsersExportController::class)->name('users.export.download');

        Route::get('/users/{user}', ShowAdminUserDetailPageController::class)->name('users.show');
        Route::get('/users', ShowAdminUsersPageController::class)->name('users.index');
        Route::put('/users/{user}', AssignUserRolesAndPermissionsController::class)->name('users.update');
    });
});
