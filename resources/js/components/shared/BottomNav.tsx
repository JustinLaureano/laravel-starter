import { Link, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { navigation, isNavGroup, type NavLink, type NavGroup } from '@/config/navigation';
import { usePermissions } from '@/hooks/usePermissions';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

function isActiveUrl(href: string, currentUrl: string): boolean {
    return currentUrl === href || currentUrl.startsWith(href + '/');
}

function isGroupActive(group: NavGroup, currentUrl: string): boolean {
    return group.children.some((child) => isActiveUrl(child.href, currentUrl));
}

function BottomNavLink({ item, currentUrl }: { item: NavLink; currentUrl: string }) {
    const { t } = useTranslation();
    const isActive = isActiveUrl(item.href, currentUrl);

    return (
        <Link
            href={item.href}
            className={cn(
                'flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium transition-colors',
                isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground',
            )}
        >
            <item.icon className="size-5" />
            <span>{t(item.title)}</span>
        </Link>
    );
}

function BottomNavGroup({ item, currentUrl }: { item: NavGroup; currentUrl: string }) {
    const { t } = useTranslation();
    const isActive = isGroupActive(item, currentUrl);

    return (
        <Popover>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    className={cn(
                        'flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium transition-colors',
                        isActive
                            ? 'text-primary'
                            : 'text-muted-foreground hover:text-foreground',
                    )}
                >
                    <item.icon className="size-5" />
                    <span>{t(item.title)}</span>
                </button>
            </PopoverTrigger>
            <PopoverContent
                side="top"
                align="center"
                className="w-48 p-1"
            >
                <nav className="flex flex-col gap-0.5">
                    {item.children.map((child) => {
                        const isChildActive = isActiveUrl(child.href, currentUrl);

                        return (
                            <Link
                                key={child.href}
                                href={child.href}
                                className={cn(
                                    'flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors',
                                    isChildActive
                                        ? 'bg-accent text-accent-foreground font-medium'
                                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                                )}
                            >
                                <child.icon className="size-4" />
                                <span>{t(child.title)}</span>
                            </Link>
                        );
                    })}
                </nav>
            </PopoverContent>
        </Popover>
    );
}

export function BottomNav() {
    const { can } = usePermissions();
    const { url } = usePage();

    const filteredNavigation = navigation.filter((item) => {
        if (item.permission && !can(item.permission)) {
            return false;
        }

        return true;
    });

    return (
        <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background md:hidden">
            <div className="flex items-center justify-around">
                {filteredNavigation.map((item) => {
                    if (isNavGroup(item)) {
                        return (
                            <BottomNavGroup
                                key={item.title}
                                item={item}
                                currentUrl={url}
                            />
                        );
                    }

                    return (
                        <BottomNavLink
                            key={item.href}
                            item={item}
                            currentUrl={url}
                        />
                    );
                })}
            </div>
        </nav>
    );
}
