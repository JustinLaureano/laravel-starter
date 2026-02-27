import { useTranslation } from 'react-i18next';
import type { SharedProps } from '@/types';
import AppLayout from '@/components/layouts/AppLayout';
import { AdminUsersTable, type AdminUsersFilters, type PaginatedUsers } from '@/components/shared/AdminUsersTable';

interface Props extends SharedProps {
    users: PaginatedUsers;
    filters: AdminUsersFilters;
}

export default function AdminOverview(props: Props) {
    const { t } = useTranslation();
    const { users, filters } = props;

    return (
        <AppLayout title={t('Users')}>
            <div className="mx-auto max-w-5xl flex flex-col gap-6">
                <AdminUsersTable users={users} filters={filters} baseUrl="/admin" />
            </div>
        </AppLayout>
    );
}
