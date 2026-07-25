import Link from 'next/link'
import { Search, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CartDrawer } from '@/components/catalog/cart-drawer'
import { createClient } from '@/utils/supabase/server'

export async function PublicHeader() {
    const supabase = await createClient()
    const { data: settings } = await supabase.from('settings').select('company_name').limit(1).single()
    const storeName = settings?.company_name || 'CatálogoPro'

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-6 md:gap-10">
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="inline-block font-bold text-xl tracking-tight text-neutral-900">
                            {storeName}
                        </span>
                    </Link>
                    <nav className="hidden md:flex gap-6">
                        <Link href="/" className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900">
                            Início
                        </Link>
                        <Link href="/#produtos" className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900">
                            Produtos
                        </Link>
                    </nav>
                </div>

                <div className="flex items-center gap-2 sm:gap-4 ml-auto">
                    <div className="relative hidden md:block w-48 lg:w-80">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-neutral-500" />
                        <input
                            type="search"
                            placeholder="Buscar produtos..."
                            className="h-9 w-full rounded-full border border-neutral-200 bg-neutral-100/50 pl-9 pr-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        />
                    </div>

                    <nav className="flex items-center gap-1 sm:gap-2">
                        {/* Mobile Search Button (Placeholder for an actual mobile search expansion) */}
                        <Button variant="ghost" size="icon" className="md:hidden text-neutral-700">
                            <Search className="h-5 w-5" />
                        </Button>
                        <CartDrawer />
                        <Link href="/minha-conta" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-neutral-100 h-9 w-9 text-neutral-700">
                            <User className="h-5 w-5" />
                            <span className="sr-only">Minha Conta</span>
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    )
}
