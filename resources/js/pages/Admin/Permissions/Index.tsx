import { useState } from 'react';
import { router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import type { SharedProps } from '@/types';
import type { PermissionResource } from '@/types/resources';
import AppLayout from '@/components/layouts/AppLayout';
import CreatePermissionCard from '@/components/admin/CreatePermissionCard';
import PermissionCard from '@/components/admin/PermissionCard';

interface Props extends SharedProps {
    permissions: {
        data: PermissionResource[];
    }
}

export default function PermissionsIndex({ permissions, ...props }: Props) {
    const { t } = useTranslation();

    const status = props.flash?.status;
    const [editingId, setEditingId] = useState<number | null>(null);

    function handleDelete(permissionId: number) {
        if (!confirm(t('Are you sure you want to delete this permission?'))) {
            return;
        }
        router.delete(`/admin/permissions/${permissionId}`);
    }

    return (
        <AppLayout title={t('Manage Permissions')}>
            <div className="mx-auto max-w-4xl flex flex-col gap-8">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    {t('Manage Permissions')}
                </h1>

                {status && (
                    <p className="rounded-lg border border-border bg-muted/50 px-4 py-2 text-sm text-foreground">
                        {t(`Permission ${status.replace('permission-', '')} successfully.`)}
                    </p>
                )}

                <CreatePermissionCard />

                <section className="rounded-lg border border-border bg-card">
                    <div className="p-6 pb-0">
                        <h2 className="text-lg font-semibold text-foreground mb-4">
                            {t('Existing Permissions')}
                        </h2>
                    </div>
                    {permissions.data.length === 0 ? (
                        <p className="px-6 pb-6 text-sm text-muted-foreground">
                            {t('No permissions found.')}
                        </p>
                    ) : (
                        <div className="divide-y divide-border">
                            {permissions.data.map((permission) => (
                                <PermissionCard
                                    key={permission.id}
                                    permission={permission}
                                    isEditing={editingId === permission.id}
                                    onEdit={(p) => setEditingId(p.id)}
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
