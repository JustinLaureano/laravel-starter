import { useTranslation } from 'react-i18next';
import { useForm } from '@inertiajs/react';
import { SubmitEvent, useEffect } from 'react';
import AppLayout from '@/components/layouts/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { SharedProps } from '@/types';

interface Props extends SharedProps {}

export default function Profile(props: Props) {
    const { t } = useTranslation();
    const { auth } = props;
    const user = auth.user!;
    const settings = user.settings ?? { theme: 'system' as const, language: 'en' as const };

    const profileForm = useForm({
        name: user.name,
    });

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const settingsForm = useForm({
        theme: settings.theme,
        language: settings.language,
    });

    useEffect(() => {
        profileForm.setData('name', user.name);
    }, [user.name]);

    useEffect(() => {
        settingsForm.setData('theme', settings.theme);
        settingsForm.setData('language', settings.language);
    }, [settings.theme, settings.language]);

    function handleProfileSubmit(e: SubmitEvent) {
        e.preventDefault();
        profileForm.put('/profile');
    }

    function handlePasswordSubmit(e: SubmitEvent) {
        e.preventDefault();
        passwordForm.put('/profile/password', {
            onSuccess: () => passwordForm.reset(),
        });
    }

    function handleSettingsSubmit(e: SubmitEvent) {
        e.preventDefault();
        settingsForm.put('/profile/settings');
    }

    const status = props.flash?.status;

    return (
        <AppLayout title={t('Profile')}>
            <div className="mx-auto max-w-2xl flex flex-col gap-8">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    {t('Profile')}
                </h1>

                {status === 'profile-updated' && (
                    <p className="rounded-lg border border-border bg-muted/50 px-4 py-2 text-sm text-foreground">
                        {t('Profile updated successfully.')}
                    </p>
                )}
                {status === 'password-updated' && (
                    <p className="rounded-lg border border-border bg-muted/50 px-4 py-2 text-sm text-foreground">
                        {t('Password updated successfully.')}
                    </p>
                )}
                {status === 'settings-updated' && (
                    <p className="rounded-lg border border-border bg-muted/50 px-4 py-2 text-sm text-foreground">
                        {t('Preferences updated successfully.')}
                    </p>
                )}

                <section className="rounded-lg border border-border bg-card p-6">
                    <h2 className="text-lg font-semibold text-foreground mb-4">
                        {t('Profile Information')}
                    </h2>
                    <form onSubmit={handleProfileSubmit} className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="name">{t('Name')}</Label>
                            <Input
                                id="name"
                                type="text"
                                autoComplete="name"
                                value={profileForm.data.name}
                                onChange={(e) => profileForm.setData('name', e.target.value)}
                                aria-invalid={!!profileForm.errors.name}
                            />
                            {profileForm.errors.name && (
                                <p className="text-sm text-destructive">
                                    {profileForm.errors.name}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="email">{t('Email')}</Label>
                            <Input
                                id="email"
                                type="email"
                                value={user.email}
                                readOnly
                                disabled
                                className="bg-muted/50 cursor-not-allowed opacity-80"
                            />
                        </div>
                        <Button type="submit" disabled={profileForm.processing}>
                            {t('Save')}
                        </Button>
                    </form>
                </section>

                <section className="rounded-lg border border-border bg-card p-6">
                    <h2 className="text-lg font-semibold text-foreground mb-4">
                        {t('Update Password')}
                    </h2>
                    <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="current_password">{t('Current Password')}</Label>
                            <Input
                                id="current_password"
                                type="password"
                                autoComplete="current-password"
                                value={passwordForm.data.current_password}
                                onChange={(e) =>
                                    passwordForm.setData('current_password', e.target.value)
                                }
                                aria-invalid={!!passwordForm.errors.current_password}
                            />
                            {passwordForm.errors.current_password && (
                                <p className="text-sm text-destructive">
                                    {passwordForm.errors.current_password}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="password">{t('New Password')}</Label>
                            <Input
                                id="password"
                                type="password"
                                autoComplete="new-password"
                                value={passwordForm.data.password}
                                onChange={(e) => passwordForm.setData('password', e.target.value)}
                                aria-invalid={!!passwordForm.errors.password}
                            />
                            {passwordForm.errors.password && (
                                <p className="text-sm text-destructive">
                                    {passwordForm.errors.password}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="password_confirmation">
                                {t('Confirm Password')}
                            </Label>
                            <Input
                                id="password_confirmation"
                                type="password"
                                autoComplete="new-password"
                                value={passwordForm.data.password_confirmation}
                                onChange={(e) =>
                                    passwordForm.setData('password_confirmation', e.target.value)
                                }
                                aria-invalid={!!passwordForm.errors.password_confirmation}
                            />
                            {passwordForm.errors.password_confirmation && (
                                <p className="text-sm text-destructive">
                                    {passwordForm.errors.password_confirmation}
                                </p>
                            )}
                        </div>
                        <Button type="submit" disabled={passwordForm.processing}>
                            {t('Update Password')}
                        </Button>
                    </form>
                </section>

                <section className="rounded-lg border border-border bg-card p-6">
                    <h2 className="text-lg font-semibold text-foreground mb-4">
                        {t('Preferences')}
                    </h2>
                    <form onSubmit={handleSettingsSubmit} className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="theme">{t('Theme')}</Label>
                            <select
                                id="theme"
                                value={settingsForm.data.theme}
                                onChange={(e) =>
                                    settingsForm.setData(
                                        'theme',
                                        e.target.value as 'light' | 'dark' | 'system',
                                    )
                                }
                                aria-invalid={!!settingsForm.errors.theme}
                                className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none md:text-sm disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30"
                            >
                                <option value="light">{t('Light')}</option>
                                <option value="dark">{t('Dark')}</option>
                                <option value="system">{t('System')}</option>
                            </select>
                            {settingsForm.errors.theme && (
                                <p className="text-sm text-destructive">
                                    {settingsForm.errors.theme}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="language">{t('Language')}</Label>
                            <select
                                id="language"
                                value={settingsForm.data.language}
                                onChange={(e) =>
                                    settingsForm.setData(
                                        'language',
                                        e.target.value as 'en' | 'es',
                                    )
                                }
                                aria-invalid={!!settingsForm.errors.language}
                                className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none md:text-sm disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30"
                            >
                                <option value="en">{t('English')}</option>
                                <option value="es">{t('Spanish')}</option>
                            </select>
                            {settingsForm.errors.language && (
                                <p className="text-sm text-destructive">
                                    {settingsForm.errors.language}
                                </p>
                            )}
                        </div>
                        <Button type="submit" disabled={settingsForm.processing}>
                            {t('Save')}
                        </Button>
                    </form>
                </section>
            </div>
        </AppLayout>
    );
}
