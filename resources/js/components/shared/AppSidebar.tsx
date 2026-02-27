import { Link, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ChevronsUpDown, LogOut, User } from 'lucide-react';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarSeparator,
    SidebarTrigger,
    useSidebar,
} from '@/components/ui/sidebar';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ModeToggle } from '@/components/shared/ModeToggle';
import { LocaleSwitcher } from '@/components/shared/LocaleSwitcher';
import { usePermissions } from '@/hooks/usePermissions';
import { navigation, isNavGroup, type NavItem, type NavLink, type NavGroup } from '@/config/navigation';

function isActiveUrl(href: string, currentUrl: string): boolean {
    return currentUrl === href || currentUrl.startsWith(href + '/');
}

function isGroupActive(group: NavGroup, currentUrl: string): boolean {
    if (group.href && isActiveUrl(group.href, currentUrl)) {
        return true;
    }

    return group.children.some((child) => isActiveUrl(child.href, currentUrl));
}

function NavDirectLink({ item, currentUrl }: { item: NavLink; currentUrl: string }) {
    const { t } = useTranslation();
    const { setOpenMobile } = useSidebar();
    const isActive = isActiveUrl(item.href, currentUrl);

    return (
        <SidebarMenuItem>
            <SidebarMenuButton
                asChild
                isActive={isActive}
                tooltip={t(item.title)}
                className="data-active:bg-primary/10 data-active:text-primary data-active:font-semibold"
            >
                <Link href={item.href} onClick={() => setOpenMobile(false)}>
                    <item.icon />
                    <span>{t(item.title)}</span>
                </Link>
            </SidebarMenuButton>
        </SidebarMenuItem>
    );
}

function NavCollapsibleGroup({ item, currentUrl }: { item: NavGroup; currentUrl: string }) {
    const { t } = useTranslation();
    const { state, setOpenMobile } = useSidebar();
    const isActive = isGroupActive(item, currentUrl);
    const isCollapsed = state === 'collapsed';

    return (
        <Collapsible asChild defaultOpen={isActive} className="group/collapsible">
            <SidebarMenuItem>
                {isCollapsed && item.href ? (
                    <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={t(item.title)}
                        className="data-active:bg-primary/10 data-active:text-primary data-active:font-semibold"
                    >
                        <Link href={item.href} onClick={() => setOpenMobile(false)}>
                            <item.icon />
                            <span>{t(item.title)}</span>
                        </Link>
                    </SidebarMenuButton>
                ) : (
                    <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                            tooltip={t(item.title)}
                            isActive={isActive}
                            className="data-active:bg-primary/10 data-active:text-primary data-active:font-semibold"
                        >
                            <item.icon />
                            <span>{t(item.title)}</span>
                            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                )}
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {item.children.map((child) => (
                            <SidebarMenuSubItem key={child.href}>
                                <SidebarMenuSubButton
                                    asChild
                                    isActive={isActiveUrl(child.href, currentUrl)}
                                >
                                    <Link href={child.href} onClick={() => setOpenMobile(false)}>
                                        <child.icon />
                                        <span>{t(child.title)}</span>
                                    </Link>
                                </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                        ))}
                    </SidebarMenuSub>
                </CollapsibleContent>
            </SidebarMenuItem>
        </Collapsible>
    );
}

function SidebarNavItem({ item, currentUrl }: { item: NavItem; currentUrl: string }) {
    if (isNavGroup(item)) {
        return <NavCollapsibleGroup item={item} currentUrl={currentUrl} />;
    }

    return <NavDirectLink item={item} currentUrl={currentUrl} />;
}

function getUserInitials(name: string | undefined): string {
    if (!name) {
        return '?';
    }

    return name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

function SidebarUserMenu() {
    const { t } = useTranslation();
    const { auth } = usePage().props;
    const { setOpenMobile } = useSidebar();

    function handleLogout(): void {
        router.post('/logout');
    }

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            size="lg"
                            className="rounded-lg border border-border data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                        >
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                                <span className="text-xs font-medium">
                                    {getUserInitials(auth.user?.name)}
                                </span>
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-semibold">
                                    {auth.user?.name}
                                </span>
                                <span className="truncate text-xs text-muted-foreground">
                                    {auth.user?.email}
                                </span>
                            </div>
                            <ChevronsUpDown className="ml-auto size-4 text-muted-foreground" />
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="w-[--radix-dropdown-menu-trigger-width] min-w-56"
                        side="right"
                        align="end"
                        sideOffset={4}
                    >
                        <DropdownMenuLabel className="flex flex-col gap-0.5">
                            <span className="text-sm font-medium text-foreground">
                                {auth.user?.name}
                            </span>
                            <span className="text-xs font-normal text-muted-foreground">
                                {auth.user?.email}
                            </span>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link
                                href="/profile"
                                className="flex items-center gap-2"
                                onClick={() => setOpenMobile(false)}
                            >
                                <User className="size-4" />
                                {t('Profile')}
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleLogout}>
                            <LogOut />
                            {t('Log out')}
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}

export function AppSidebar() {
    const { t } = useTranslation();
    const { can } = usePermissions();
    const { url } = usePage();

    const filteredNavigation = navigation.filter((item) => {
        if (item.permission && !can(item.permission)) {
            return false;
        }

        return true;
    });

    return (
        <Sidebar collapsible="icon" variant="sidebar">
            <SidebarHeader>
                <div className="flex items-center justify-between">
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton size="lg" asChild>
                                <Link href="/dashboard">
                                    <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                        <span className="text-sm font-bold">LS</span>
                                    </div>
                                    <span className="truncate text-lg font-semibold tracking-tight">
                                        Laravel Starter
                                    </span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                    <SidebarTrigger className="group-data-[collapsible=icon]:hidden" />
                </div>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>{t('Navigation')}</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-1">
                            {filteredNavigation.map((item) => (
                                <SidebarNavItem
                                    key={isNavGroup(item) ? item.title : item.href}
                                    item={item}
                                    currentUrl={url}
                                />
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarSeparator />
                <div className="flex items-center gap-1 px-2 py-1 group-data-[collapsible=icon]:hidden">
                    <LocaleSwitcher />
                    <ModeToggle />
                </div>
                <SidebarUserMenu />
                <div className="px-2 py-1 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
                    {t('Version')} 0.0.0
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
