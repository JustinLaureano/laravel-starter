import { type LucideIcon } from 'lucide-react';
import { Crown, KeyRound, LayoutDashboard, LayoutGrid, ShieldCheck, Users } from 'lucide-react';

export type NavLink = {
    title: string;
    href: string;
    icon: LucideIcon;
    permission?: string;
};

export type NavGroup = {
    title: string;
    icon: LucideIcon;
    permission?: string;
    href?: string;
    children: NavLink[];
};

export type NavItem = NavLink | NavGroup;

export function isNavGroup(item: NavItem): item is NavGroup {
    return 'children' in item;
}

export function isNavLink(item: NavItem): item is NavLink {
    return 'href' in item;
}

export const navigation: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        title: 'Admin',
        icon: ShieldCheck,
        permission: 'view-admin-dashboard',
        href: '/admin',
        children: [
            {
                title: 'Overview',
                href: '/admin',
                icon: LayoutGrid,
            },
            {
                title: 'Roles',
                href: '/admin/roles',
                icon: Crown,
            },
            {
                title: 'Permissions',
                href: '/admin/permissions',
                icon: KeyRound,
            },
            {
                title: 'Users',
                href: '/admin/users',
                icon: Users,
            },
        ],
    },
];
