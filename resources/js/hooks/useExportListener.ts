import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import type Echo from 'laravel-echo';

interface ExportReadyPayload {
    filename: string;
}

interface ExportFailedPayload {
    message: string;
}

export function useExportListener(userId: number | undefined, onReady?: () => void) {
    const channelRef = useRef<ReturnType<Echo['private']> | null>(null);

    useEffect(() => {
        if (!userId || !window.Echo) {
            return;
        }

        const channel = window.Echo.private(`App.Models.User.${userId}`);
        channelRef.current = channel;

        channel.listen('UserExportReady', (payload: ExportReadyPayload) => {
            toast.success('User export is ready!', {
                description: payload.filename,
                action: {
                    label: 'Download',
                    onClick: () => {
                        window.location.href = '/admin/users/export/download';
                    },
                },
                duration: 15000,
            });
            onReady?.();
        });

        channel.listen('UserExportFailed', (payload: ExportFailedPayload) => {
            toast.error('User export failed', {
                description: payload.message,
            });
            onReady?.();
        });

        return () => {
            channel.stopListening('UserExportReady');
            channel.stopListening('UserExportFailed');
            channelRef.current = null;
        };
    }, [userId, onReady]);
}
