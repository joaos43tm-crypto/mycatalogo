import Link from 'next/link'
import { ReactNode } from 'react'
import { LayoutDashboard, Tag, Package, ShoppingCart, LogOut, Menu, Settings } from 'lucide-react'
import { adminLogoutAction } from '@/app/actions/admin-auth'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { createClient } from '@/utils/supabase/server'

export default async function AdminLayout({ children }: { children: ReactNode }) {
    const NavLinks = () => (
        <>
            <nav className="flex-1 p-4 space-y-2">
                <Link href="/admin/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors">
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                </Link>
                <Link href="/admin/pedidos" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors">
                    <ShoppingCart className="h-4 w-4" />
                    Pedidos
                </Link>
                <Link href="/admin/produtos" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors">
                    <Package className="h-4 w-4" />
                    Produtos
                </Link>
                <Link href="/admin/categorias" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors">
                    <Tag className="h-4 w-4" />
                    Categorias
                </Link>
                <Link href="/admin/configuracoes" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors">
                    <Settings className="h-4 w-4" />
                    Configurações
                </Link>
            </nav>

            <div className="p-4 border-t border-neutral-200">
                <form action={adminLogoutAction}>
                    <Button variant="ghost" className="w-full justify-start text-neutral-700" type="submit">
                        <LogOut className="h-4 w-4 mr-3" />
                        Sair do Sistema
                    </Button>
                </form>
            </div>
        </>
    )

    const MobileNavLinks = () => (
        <>
            <nav className="flex-1 p-4 space-y-2">
                <SheetClose render={<Link href="/admin/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors" />}>
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                </SheetClose>
                <SheetClose render={<Link href="/admin/pedidos" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors" />}>
                    <ShoppingCart className="h-4 w-4" />
                    Pedidos
                </SheetClose>
                <SheetClose render={<Link href="/admin/produtos" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors" />}>
                    <Package className="h-4 w-4" />
                    Produtos
                </SheetClose>
                <SheetClose render={<Link href="/admin/categorias" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors" />}>
                    <Tag className="h-4 w-4" />
                    Categorias
                </SheetClose>
                <SheetClose render={<Link href="/admin/configuracoes" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 transition-colors" />}>
                    <Settings className="h-4 w-4" />
                    Configurações
                </SheetClose>
            </nav>

            <div className="p-4 border-t border-neutral-200">
                <form action={adminLogoutAction}>
                    <SheetClose render={<Button variant="ghost" className="w-full justify-start text-neutral-700" type="submit" />}>
                        <LogOut className="h-4 w-4 mr-3" />
                        Sair do Sistema
                    </SheetClose>
                </form>
            </div>
        </>
    )

    let adminTheme = 'teal'
    try {
        const supabase = await createClient()
        const { data } = await supabase.from('settings').select('admin_theme').limit(1).single()
        if (data?.admin_theme) adminTheme = data.admin_theme
    } catch (e) {
        console.error('Error fetching admin theme', e)
    }

    return (
        <div data-theme={adminTheme} className="min-h-screen bg-background flex flex-col md:flex-row font-sans">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex w-64 bg-card border-r border-border flex-col shrink-0">
                <div className="h-16 flex items-center px-6 border-b border-border">
                    <span className="font-bold text-lg text-primary">Admin Panel</span>
                </div>
                <NavLinks />
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0 overflow-auto flex flex-col">
                {/* Mobile Header */}
                <header className="md:hidden flex flex-shrink-0 items-center justify-between h-16 px-4 bg-card border-b border-border shadow-sm">
                    <span className="font-bold text-lg text-primary">Admin Panel</span>
                    <Sheet>
                        <SheetTrigger className="p-2 hover:bg-neutral-100 rounded-md transition-colors text-foreground">
                            <Menu className="h-5 w-5" />
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[280px] p-0 flex flex-col bg-card">
                            <div className="h-16 flex flex-shrink-0 items-center px-6 border-b border-border">
                                <span className="font-bold text-lg text-primary">Admin Panel</span>
                            </div>
                            <MobileNavLinks />
                        </SheetContent>
                    </Sheet>
                </header>

                <div className="p-4 sm:p-6 md:p-8 overflow-x-hidden">
                    {children}
                </div>
            </main>
        </div>
    )
}
