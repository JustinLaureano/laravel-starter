import { useTranslation } from 'react-i18next';
import GuestLayout from '@/components/layouts/GuestLayout';
import { Button } from '@/components/ui/button';

export default function Welcome() {
    const { t } = useTranslation();

    return (
        <GuestLayout title={t('Welcome')}>
            <div className="flex max-w-2xl flex-col items-center gap-8 text-center">
                <div className="flex flex-col gap-4">
                    <h1 className="text-5xl font-bold tracking-tight text-foreground">
                        Laravel Starter
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        {t('Welcome')}
                    </p>
                </div>
                <div className="flex gap-4">
                    <Button size="lg">
                        {t('Get Started')}
                    </Button>
                    <Button variant="outline" size="lg">
                        {t('Learn More')}
                    </Button>
                </div>
            </div>
        </GuestLayout>
    );
}
