import { Languages } from 'lucide-react';
import { router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from '@/hooks/useTheme';
import type { SharedProps } from '@/types';

const locales = [
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Spanish' },
] as const;

export function LocaleSwitcher() {
    const { auth, locale: currentLocale } = usePage<SharedProps>().props;
    const { t } = useTranslation();
    const { theme } = useTheme();

    function switchLocale(locale: string) {
        if (locale === currentLocale) {
            return;
        }

        if (auth.user) {
            router.put('/profile/settings', {
                theme,
                language: locale,
            }, {
                preserveState: true,
                preserveScroll: true,
            });
        } else {
            router.post('/locale', { locale }, {
                preserveState: true,
                preserveScroll: true,
            });
        }
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                    <Languages className="size-[1.2rem]" />
                    <span className="sr-only">{t('Language')}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {locales.map((locale) => (
                    <DropdownMenuItem
                        key={locale.code}
                        onClick={() => switchLocale(locale.code)}
                        className={currentLocale === locale.code ? 'font-semibold' : ''}
                    >
                        {t(locale.label)}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
