import { useTranslation } from 'react-i18next';
import type { SharedProps } from '@/types';
import AppLayout from '@/components/layouts/AppLayout';

interface Props extends SharedProps {}

export default function Dashboard(props: Props) {
    const { t } = useTranslation();
    const { auth } = props;

    return (
        <AppLayout title={t('Dashboard')}>
            <div className="flex flex-col gap-4">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    {t('Dashboard')}
                </h1>
                <p className="text-muted-foreground">
                    {t('Welcome back, :name!', { name: auth.user?.name })}
                </p>
            </div>
        </AppLayout>
    );
}
