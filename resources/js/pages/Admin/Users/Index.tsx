import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { toast } from 'sonner';
import type { SharedProps } from '@/types';
import AppLayout from '@/components/layouts/AppLayout';
import { AdminUsersTable, type AdminUsersFilters, type PaginatedUsers } from '@/components/shared/AdminUsersTable';
import { Button } from '@/components/ui/button';
import { useExportListener } from '@/hooks/useExportListener';

interface Props extends SharedProps {
    users: PaginatedUsers;
    filters: AdminUsersFilters;
}

export default function UsersIndex(props: Props) {
    const { t } = useTranslation();
    const { users, filters, auth } = props;
    const [exporting, setExporting] = useState(false);

    const handleExportReady = useCallback(() => {
        setExporting(false);
    }, []);

    useExportListener(auth.user?.id, handleExportReady);

    async function handleExport() {
        setExporting(true);

        try {
            await axios.post('/admin/users/export');
            toast.info(t('Export started. You will be notified when it is ready.'));
        }
        catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 429) {
                toast.error(t('Too many exports. Please wait a minute before trying again.'));
            }
            else {
                toast.error(t('Failed to start export.'));
            }

            setExporting(false);
        }
    }

    return (
        <AppLayout title={t('Manage Users')}>
            <div className="mx-auto max-w-5xl flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        {t('Manage Users')}
                    </h1>
                    <Button onClick={handleExport} disabled={exporting} variant="outline">
                        {exporting ? t('Exporting...') : t('Export Users')}
                    </Button>
                </div>
                <AdminUsersTable users={users} filters={filters} baseUrl="/admin/users" />
            </div>
        </AppLayout>
    );
}
