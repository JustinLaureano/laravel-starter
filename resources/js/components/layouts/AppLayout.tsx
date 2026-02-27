import { Head } from '@inertiajs/react';
import { Toaster } from 'sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/shared/AppSidebar';
import { BottomNav } from '@/components/shared/BottomNav';
import { Separator } from '@/components/ui/separator';
import { useTheme } from '@/hooks/useTheme';

interface AppLayoutProps {
    title?: string;
    children: React.ReactNode;
}

export default function AppLayout({ title, children }: AppLayoutProps) {
    const { theme } = useTheme();

    return (
        <TooltipProvider>
            {title && <Head title={title} />}
            <SidebarProvider>
                <AppSidebar />
                <SidebarInset>
                    <header className="hidden h-12 items-center gap-2 border-b border-border px-4 md:flex lg:hidden">
                        <SidebarTrigger />
                        <Separator orientation="vertical" className="h-4" />
                        <span className="text-sm font-semibold tracking-tight text-foreground">
                            Laravel Starter
                        </span>
                    </header>
                    <main className="flex-1 p-6 pb-20 md:pb-6">
                        {children}
                    </main>
                </SidebarInset>
                <BottomNav />
            </SidebarProvider>
            <Toaster richColors position="top-right" theme={theme} />
        </TooltipProvider>
    );
}
