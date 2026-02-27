<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class DownloadUsersExportController extends Controller
{
    public function __invoke(Request $request): StreamedResponse
    {
        $disk = Storage::disk('local');
        $files = collect($disk->files('exports'))
            ->filter(fn (string $path) => str_starts_with(basename($path), 'users-'.$request->user()->id.'-'))
            ->sort()
            ->values();

        if ($files->isEmpty()) {
            throw new NotFoundHttpException('No export file found.');
        }

        $latestFile = $files->last();

        return $disk->download($latestFile, 'users-export.csv', [
            'Content-Type' => 'text/csv',
        ]);
    }
}
