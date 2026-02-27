import { SubmitEvent } from 'react';
import { useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Pencil, Trash2, X } from 'lucide-react';
import type { RoleResource } from '@/types/resources';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

interface RoleCardProps {
    role: RoleResource;
    availablePermissions: string[];
    isEditing: boolean;
    onEdit: (role: RoleResource) => void;
    onCancelEdit: () => void;
    onDelete: (roleId: number) => void;
}

export default function RoleCard({ role, availablePermissions, isEditing, onEdit, onCancelEdit, onDelete }: RoleCardProps) {
    const { t } = useTranslation();
    const editForm = useForm({
        name: '',
        permissions: [] as string[],
    });

    function startEdit() {
        editForm.setData({
            name: role.name,
            permissions: role.permissions.map((p) => p.name),
        });
        onEdit(role);
    }

    function handleEdit(e: SubmitEvent) {
        e.preventDefault();
        editForm.put(`/admin/roles/${role.id}`, {
            onSuccess: () => {
                onCancelEdit();
                editForm.reset();
            },
        });
    }

    function handleCancelEdit() {
        onCancelEdit();
        editForm.reset();
    }

    function togglePermission(permission: string) {
        const current = editForm.data.permissions;
        if (current.includes(permission)) {
            editForm.setData('permissions', current.filter((p) => p !== permission));
        } else {
            editForm.setData('permissions', [...current, permission]);
        }
    }

    if (isEditing) {
        return (
            <div className="p-6">
                <form onSubmit={handleEdit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor={`edit-name-${role.id}`}>
                            {t('Role Name')}
                        </Label>
                        <Input
                            id={`edit-name-${role.id}`}
                            type="text"
                            value={editForm.data.name}
                            onChange={(e) => editForm.setData('name', e.target.value)}
                            aria-invalid={!!editForm.errors.name}
                        />
                        {editForm.errors.name && (
                            <p className="text-sm text-destructive">
                                {editForm.errors.name}
                            </p>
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
                                            checked={editForm.data.permissions.includes(permission)}
                                            onCheckedChange={() => togglePermission(permission)}
                                        />
                                        {permission}
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}
                    <div className="flex gap-2">
                        <Button type="submit" disabled={editForm.processing}>
                            {t('Save')}
                        </Button>
                        <Button type="button" variant="outline" onClick={handleCancelEdit}>
                            <X data-icon="inline-start" />
                            {t('Cancel')}
                        </Button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <span className="font-medium text-foreground">
                        {role.name}
                    </span>
                    {role.permissions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            {role.permissions.map((p) => (
                                <span
                                    key={p.id}
                                    className="inline-flex items-center rounded-md border border-border bg-muted/50 px-2 py-0.5 text-xs text-muted-foreground"
                                >
                                    {p.name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
                <div className="flex shrink-0 gap-1">
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={startEdit}
                        aria-label={t('Edit')}
                    >
                        <Pencil />
                    </Button>
                    <Button
                        variant="destructive"
                        size="icon-sm"
                        onClick={() => onDelete(role.id)}
                        aria-label={t('Delete')}
                    >
                        <Trash2 />
                    </Button>
                </div>
            </div>
        </div>
    );
}
