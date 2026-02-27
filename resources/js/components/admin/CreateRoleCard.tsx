import { SubmitEvent } from 'react';
import { useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

interface CreateRoleCardProps {
    availablePermissions: string[];
}

export default function CreateRoleCard({ availablePermissions }: CreateRoleCardProps) {
    const { t } = useTranslation();
    const form = useForm({
        name: '',
        permissions: [] as string[],
    });

    function handleSubmit(e: SubmitEvent) {
        e.preventDefault();

        form.post('/admin/roles', {
            onSuccess: () => form.reset(),
        });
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
        <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
                {t('Create Role')}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="create-name">{t('Role Name')}</Label>
                    <Input
                        id="create-name"
                        type="text"
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        placeholder={t('e.g. editor')}
                        aria-invalid={!!form.errors.name}
                    />
                    {form.errors.name && (
                        <p className="text-sm text-destructive">{form.errors.name}</p>
                    )}
                </div>
                {availablePermissions.length > 0 && (
                    <div className="flex flex-col gap-1.5">
                        <Label>{t('Permissions')}</Label>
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
                    </div>
                )}
                <Button type="submit" disabled={form.processing}>
                    {t('Create Role')}
                </Button>
            </form>
        </section>
    );
}
