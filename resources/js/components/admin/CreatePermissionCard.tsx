import { SubmitEvent } from 'react';
import { useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function CreatePermissionCard() {
    const { t } = useTranslation();
    const form = useForm({ name: '' });

    function handleSubmit(e: SubmitEvent) {
        e.preventDefault();

        form.post('/admin/permissions', {
            onSuccess: () => form.reset(),
        });
    }

    return (
        <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
                {t('Create Permission')}
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="create-name">{t('Permission Name')}</Label>
                    <Input
                        id="create-name"
                        type="text"
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        placeholder={t('e.g. publish-posts')}
                        aria-invalid={!!form.errors.name}
                    />
                    {form.errors.name && (
                        <p className="text-sm text-destructive">{form.errors.name}</p>
                    )}
                </div>
                <Button type="submit" disabled={form.processing}>
                    {t('Create Permission')}
                </Button>
            </form>
        </section>
    );
}
