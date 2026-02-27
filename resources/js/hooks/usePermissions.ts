import { usePage } from '@inertiajs/react';

export function usePermissions() {
    const { auth } = usePage().props;
    const permissions = auth.permissions ?? [];

    function can(permission: string): boolean {
        return permissions.includes(permission);
    }

    return { can };
}
