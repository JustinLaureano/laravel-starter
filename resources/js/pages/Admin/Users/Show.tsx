import { SubmitEvent } from 'react';
import { Link, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import type { SharedProps } from '@/types';
import AppLayout from '@/components/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';

interface AdminUser {
    id: number;
    name: string;
    email: string;
    created_at: string;
    roles: string[];
    permissions: string[];
}

interface Props extends SharedProps {
    user: AdminUser;
    availableRoles: string[];
    availablePermissions: string[];
}

export default function UserShow(props: Props) {
    const { t } = useTranslation();
    const { user, availableRoles, availablePermissions } = props;
    const status = props.flash?.status;

    const form = useForm({
        roles: user.roles,
        permissions: user.permissions,
    });

    function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        form.put(`/admin/users/${user.id}`);
    }

    function toggleRole(role: string) {
        const current = form.data.roles;
        if (current.includes(role)) {
            form.setData('roles', current.filter((r) => r !== role));
        } else {
            form.setData('roles', [...current, role]);
        }
    }

    function togglePermission(permission: string) {
        const current = form.data.permissions;
        if (current.includes(permission)) {
            form.setData('permissions', current.filter((p) => p !== permission));
        } else {
            form.setData('permissions', [...current, permission]);
        }
    }

    return (
        <AppLayout title={user.name}>
            <div className="mx-auto max-w-4xl flex flex-col gap-8">
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon-sm" asChild>
                        <Link href="/admin" aria-label={t('Back to admin')}>
                            <ArrowLeft />
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        {user.name}
                    </h1>
                </div>

                {status === 'user-updated' && (
                    <p className="rounded-lg border border-border bg-muted/50 px-4 py-2 text-sm text-foreground">
                        {t('User updated successfully.')}
                    </p>
                )}

                <section className="rounded-lg border border-border bg-card">
                    <div className="border-b border-border px-6 py-4">
                        <h2 className="text-lg font-semibold text-foreground">
                            {t('User Details')}
                        </h2>
                    </div>
                    <div className="divide-y divide-border">
                        <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:gap-8">
                            <span className="text-sm font-medium text-muted-foreground sm:w-32">
                                {t('Name')}
                            </span>
                            <span className="text-sm text-foreground">{user.name}</span>
                        </div>
                        <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:gap-8">
                            <span className="text-sm font-medium text-muted-foreground sm:w-32">
                                {t('Email')}
                            </span>
                            <span className="text-sm text-foreground">{user.email}</span>
                        </div>
                        <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:gap-8">
                            <span className="text-sm font-medium text-muted-foreground sm:w-32">
                                {t('Created')}
                            </span>
                            <span className="text-sm text-foreground">
                                {new Date(user.created_at).toLocaleDateString(undefined, {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </span>
                        </div>
                        <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-start sm:gap-8">
                            <span className="text-sm font-medium text-muted-foreground sm:w-32 sm:pt-0.5">
                                {t('Roles')}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                                {user.roles.length > 0 ? (
                                    user.roles.map((role) => (
                                        <Badge key={role} variant="default">
                                            {role}
                                        </Badge>
                                    ))
                                ) : (
                                    <span className="text-sm text-muted-foreground">
                                        {t('No roles assigned')}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-start sm:gap-8">
                            <span className="text-sm font-medium text-muted-foreground sm:w-32 sm:pt-0.5">
                                {t('Direct Permissions')}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                                {user.permissions.length > 0 ? (
                                    user.permissions.map((permission) => (
                                        <Badge key={permission} variant="secondary">
                                            {permission}
                                        </Badge>
                                    ))
                                ) : (
                                    <span className="text-sm text-muted-foreground">
                                        {t('No direct permissions')}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <section className="rounded-lg border border-border bg-card">
                        <div className="border-b border-border px-6 py-4">
                            <h2 className="text-lg font-semibold text-foreground">
                                {t('Assign Roles & Permissions')}
                            </h2>
                        </div>
                        <div className="flex flex-col gap-6 p-6">
                            {availableRoles.length > 0 && (
                                <div className="flex flex-col gap-2">
                                    <Label>{t('Roles')}</Label>
                                    <div className="flex flex-wrap gap-3">
                                        {availableRoles.map((role) => (
                                            <label
                                                key={role}
                                                className="flex items-center gap-2 text-sm text-foreground"
                                            >
                                                <Checkbox
                                                    checked={form.data.roles.includes(role)}
                                                    onCheckedChange={() => toggleRole(role)}
                                                />
                                                {role}
                                            </label>
                                        ))}
                                    </div>
                                    {form.errors.roles && (
                                        <p className="text-sm text-destructive">
                                            {form.errors.roles}
                                        </p>
                                    )}
                                </div>
                            )}

                            {availablePermissions.length > 0 && (
                                <div className="flex flex-col gap-2">
                                    <Label>{t('Direct Permissions')}</Label>
                                    <p className="text-xs text-muted-foreground">
                                        {t('These are in addition to permissions granted through roles.')}
                                    </p>
                                    <div className="flex flex-wrap gap-3">
                                        {availablePermissions.map((permission) => (
                                            <label
                                                key={permission}
                                                className="flex items-center gap-2 text-sm text-foreground"
                                            >
                                                <Checkbox
                                                    checked={form.data.permissions.includes(permission)}
                                                    onCheckedChange={() => togglePermission(permission)}
                                                />
                                                {permission}
                                            </label>
                                        ))}
                                    </div>
                                    {form.errors.permissions && (
                                        <p className="text-sm text-destructive">
                                            {form.errors.permissions}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </section>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={form.processing}>
                            {t('Save Changes')}
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
