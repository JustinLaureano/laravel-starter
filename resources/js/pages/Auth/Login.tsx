import { useTranslation } from 'react-i18next';
import { useForm, Link } from '@inertiajs/react';
import GuestLayout from '@/components/layouts/GuestLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { FormEvent } from 'react';

export default function Login() {
    const { t } = useTranslation();

    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/login');
    }

    return (
        <GuestLayout title={t('Log in')}>
            <div className="w-full max-w-sm rounded-lg border border-border bg-card p-6 shadow-sm">
                <div className="flex flex-col gap-2 text-center mb-8">
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        {t('Log in')}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {t('Enter your credentials to access your account')}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="email">{t('Email')}</Label>
                        <Input
                            id="email"
                            type="email"
                            autoComplete="email"
                            autoFocus
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            aria-invalid={!!errors.email}
                        />
                        {errors.email && (
                            <p className="text-sm text-destructive">{errors.email}</p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="password">{t('Password')}</Label>
                        <Input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            aria-invalid={!!errors.password}
                        />
                        {errors.password && (
                            <p className="text-sm text-destructive">{errors.password}</p>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="remember"
                            checked={data.remember}
                            onCheckedChange={(checked) =>
                                setData('remember', checked === true)
                            }
                        />
                        <Label htmlFor="remember" className="text-sm font-normal">
                            {t('Remember me')}
                        </Label>
                    </div>

                    <Button type="submit" disabled={processing} className="w-full">
                        {t('Log in')}
                    </Button>
                </form>

                <p className="mt-6 text-center text-sm text-muted-foreground">
                    {t("Don't have an account?")}{' '}
                    <Link
                        href="/register"
                        className="font-medium text-foreground underline underline-offset-4 hover:no-underline"
                    >
                        {t('Register')}
                    </Link>
                </p>
            </div>
        </GuestLayout>
    );
}
