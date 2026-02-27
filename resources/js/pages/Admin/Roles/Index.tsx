import { useState } from 'react';
import { router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import type { SharedProps } from '@/types';
import type { RoleResource } from '@/types/resources';
import AppLayout from '@/components/layouts/AppLayout';
import CreateRoleCard from '@/components/admin/CreateRoleCard';
import RoleCard from '@/components/admin/RoleCard';

interface Props extends SharedProps {
    roles: {
        data: RoleResource[];
    };
    availablePermissions: string[];
}

export default function RolesIndex({ roles, availablePermissions, ...props }: Props) {
    const { t } = useTranslation();
    const status = props.flash?.status;
    const [editingId, setEditingId] = useState<number | null>(null);

    function handleDelete(roleId: number) {
        if (!confirm(t('Are you sure you want to delete this role?'))) {
            return;
        }

        router.delete(`/admin/roles/${roleId}`);
    }

    return (
        <AppLayout title={t('Manage Roles')}>
            <div className="mx-auto max-w-4xl flex flex-col gap-8">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    {t('Manage Roles')}
                </h1>

                {status && (
                    <p className="rounded-lg border border-border bg-muted/50 px-4 py-2 text-sm text-foreground">
                        {t(`Role ${status.replace('role-', '')} successfully.`)}
                    </p>
                )}

                <CreateRoleCard availablePermissions={availablePermissions} />

                <section className="rounded-lg border border-border bg-card">
                    <div className="p-6 pb-0">
                        <h2 className="text-lg font-semibold text-foreground mb-4">
                            {t('Existing Roles')}
                        </h2>
                    </div>
                    {roles.data.length === 0 ? (
                        <p className="px-6 pb-6 text-sm text-muted-foreground">
                            {t('No roles found.')}
                        </p>
                    ) : (
                        <div className="divide-y divide-border">
                            {roles.data.map((role) => (
                                <RoleCard
                                    key={role.id}
                                    role={role}
                                    availablePermissions={availablePermissions}
                                    isEditing={editingId === role.id}
                                    onEdit={(r) => setEditingId(r.id)}
                                    onCancelEdit={() => setEditingId(null)}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </AppLayout>
    );
}
