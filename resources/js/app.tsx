import './bootstrap';
import '../css/app.css';

import type { ComponentType } from 'react';
import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { initI18n } from '@/lib/i18n';
import { SyncLocale } from '@/components/shared/SyncLocale';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel Starter';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx'),
        ).then((module) => {
            const Page = (module as { default: ComponentType<object> }).default;
            return function LocaleAwarePage(props: object) {
                return (
                    <>
                        <SyncLocale />
                        <Page {...props} />
                    </>
                );
            };
        }),
    setup({ el, App, props }) {
        const initialPage = props.initialPage;
        const initialProps = initialPage.props as Record<string, unknown>;
        const locale = (initialProps.locale as string) || 'en';
        const translations = (initialProps.translations as Record<string, string>) || {};
        const authUser = initialProps.auth?.user as { settings?: { theme?: string } } | null | undefined;
        const serverTheme = authUser?.settings?.theme as 'light' | 'dark' | 'system' | undefined;

        initI18n(locale, translations);

        const root = createRoot(el);
        root.render(
            <ThemeProvider
                defaultTheme={serverTheme ?? 'system'}
                storageKey="laravel-starter-theme"
            >
                <App {...props} />
            </ThemeProvider>,
        );
    },
});
