import { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { updateTranslations } from '@/lib/i18n';
import type { SharedProps } from '@/types';

export function SyncLocale() {
    const { locale, translations } = usePage<SharedProps>().props;

    useEffect(() => {
        updateTranslations(locale, translations ?? {});
    }, [locale, translations]);

    return null;
}
