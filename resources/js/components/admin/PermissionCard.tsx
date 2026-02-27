import { SubmitEvent } from 'react';
import { useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Pencil, Trash2, X } from 'lucide-react';
import type { PermissionResource } from '@/types/resources';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface PermissionCardProps {
    permission: PermissionResource;
    isEditing: boolean;
    onEdit: (permission: PermissionResource) => void;
    onCancelEdit: () => void;
    onDelete: (permissionId: number) => void;
}

export default function PermissionCard({ permission, isEditing, onEdit, onCancelEdit, onDelete }: PermissionCardProps) {
    const { t } = useTranslation();
    const editForm = useForm({ name: '' });

    function startEdit() {
        editForm.setData({ name: permission.name });
        onEdit(permission);
    }

    function handleEdit(e: SubmitEvent) {
        e.preventDefault();
        editForm.put(`/admin/permissions/${permission.id}`, {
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

    if (isEditing) {
        return (
            <div className="p-6">
                <form onSubmit={handleEdit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor={`edit-name-${permission.id}`}>
                            {t('Permission Name')}
                        </Label>
                        <Input
                            id={`edit-name-${permission.id}`}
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
            <div className="flex items-center justify-between gap-4">
                <span className="font-medium text-foreground">
                    {permission.name}
                </span>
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
                        onClick={() => onDelete(permission.id)}
                        aria-label={t('Delete')}
                    >
                        <Trash2 />
                    </Button>
                </div>
            </div>
        </div>
    );
}
