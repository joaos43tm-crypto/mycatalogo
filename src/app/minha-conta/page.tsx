import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { decrypt } from '@/lib/jwt'
import { createAdminClient } from '@/utils/supabase/server'
import { PublicHeader } from '@/components/layout/public-header'
import Link from 'next/link'
import { ShoppingBag, ArrowLeft, Package, Clock, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CustomerOrdersClient } from '@/components/store/CustomerOrdersClient'

export const dynamic = 'force-dynamic'

export default async function MinhaContaPage() {
    const cookieStore = await cookies()
    const sessionToken = cookieStore.get('client_session')?.value

    if (!sessionToken) {
        redirect('/login')
    }

    const session = await decrypt(sessionToken)
    if (!session?.id) {
        redirect('/login')
    }

    // Use admin client since we handle auth verification manually via custom JWT
    const supabase = await createAdminClient()

    // Fetch customer's orders
    const { data: orders } = await supabase
        .from('orders')
        .select(`
            id,
            order_number,
            total,
            status,
            created_at,
            order_items (
                id,
                quantity,
                unit_price,
                products ( name )
            )
        `)
        .eq('customer_id', session.id)
        .order('created_at', { ascending: false })

    return (
        <div className="min-h-screen bg-background flex flex-col font-sans text-foreground">
            <PublicHeader />

            <main className="flex-1 container mx-auto px-4 py-8 md:py-16 max-w-4xl">
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/">
                        <Button variant="ghost" size="icon" className="rounded-full">
                            <ArrowLeft className="w-5 h-5 text-primary" />
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold tracking-tight text-primary">Meus Pedidos</h1>
                </div>

                {!orders || orders.length === 0 ? (
                    <div className="bg-card rounded-[32px] p-12 flex flex-col items-center justify-center text-center shadow-lg border border-border/50">
                        <ShoppingBag className="w-16 h-16 text-muted-foreground mb-6 opacity-30" />
                        <h2 className="text-xl font-semibold text-primary mb-2">Sua sacola de compras está vazia!</h2>
                        <p className="text-muted-foreground mb-8">Parece que você ainda não fez nenhum pedido em nossa loja.</p>
                        <Link href="/">
                            <Button className="rounded-full bg-primary hover:bg-primary/90 hidden md:inline-flex">Explorar Catálogo</Button>
                        </Link>
                    </div>
                ) : (
                    <CustomerOrdersClient orders={orders} />
                )}
            </main>
        </div>
    )
}
