import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { decrypt } from '@/lib/jwt'
import { createClient } from '@/utils/supabase/server'
import { PublicHeader } from '@/components/layout/public-header'
import Link from 'next/link'
import { ShoppingBag, ArrowLeft, Package, Clock, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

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

    const supabase = await createClient()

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
                    <div className="space-y-6">
                        {orders.map((order) => {
                            const date = new Date(order.created_at).toLocaleDateString('pt-BR', {
                                day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
                            })

                            const isCompleted = order.status === 'completed' || order.status === 'delivered'

                            return (
                                <div key={order.id} className="bg-card rounded-3xl p-6 shadow-sm border border-border/50 flex flex-col hover:shadow-md transition-shadow">
                                    <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-border/50 pb-4 mb-4 gap-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground font-medium mb-1">Pedido #{order.order_number}</p>
                                            <p className="text-xs text-muted-foreground">{date}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {isCompleted ? (
                                                <div className="flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                                                    <CheckCircle className="w-3.5 h-3.5" />
                                                    Finalizado
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1.5 rounded-full text-xs font-semibold">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    Pendente
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-6">
                                        {/* @ts-ignore */}
                                        {order.order_items.map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-center text-sm">
                                                <div className="flex items-center gap-2">
                                                    <Package className="w-4 h-4 text-muted-foreground" />
                                                    <span className="font-medium">
                                                        {item.quantity}x {/* @ts-ignore */}
                                                        {item.products?.name}
                                                    </span>
                                                </div>
                                                <span className="text-muted-foreground">
                                                    R$ {Number(item.unit_price * item.quantity).toFixed(2).replace('.', ',')}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex justify-between items-center pt-4 border-t border-border/50">
                                        <span className="text-sm font-medium text-muted-foreground">Total</span>
                                        <span className="text-xl font-bold text-primary">R$ {Number(order.total).toFixed(2).replace('.', ',')}</span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </main>
        </div>
    )
}
