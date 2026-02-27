import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { ModeToggle } from '@/components/shared/ModeToggle';
import { LocaleSwitcher } from '@/components/shared/LocaleSwitcher';
import { Button } from '@/components/ui/button';

interface GuestLayoutProps {
    title?: string;
    children: React.ReactNode;
}

export default function GuestLayout({ title, children }: GuestLayoutProps) {
    const { t } = useTranslation();

    return (
        <>
            {title && <Head title={title} />}
            <div className="flex min-h-screen flex-col bg-background">
                <header className="flex items-center justify-end gap-2 p-4">
                    <LocaleSwitcher />
                    <ModeToggle />
                    <Button variant="ghost" size="sm" asChild>
                        <Link href="/login">{t('Log in')}</Link>
                    </Button>
                </header>
                <main className="flex flex-1 flex-col items-center justify-center px-4">
                    {children}
                </main>
            </div>
        </>
    );
}
