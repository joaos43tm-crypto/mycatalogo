import { createAdminClient } from '@/utils/supabase/server'
import { AdminOrdersClient } from '@/components/admin/orders/AdminOrdersClient'

export const dynamic = 'force-dynamic'

export default async function AdminOrdersPage() {
    const supabase = await createAdminClient()

    const { data: orders, error } = await supabase
        .from('orders')
        .select(`
            *,
            customers:customer_id ( name, phone ),
            order_items (
                id,
                quantity,
                unit_price,
                products ( name )
            )
        `)
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching orders:', error)
        return <div className="text-red-500 p-8">Erro ao carregar pedidos.</div>
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Painel de Encomendas</h1>
                <p className="text-neutral-500 mt-2">Acompanhe todos os pedidos recebidos através do checkout do catálogo.</p>
            </div>

            <AdminOrdersClient initialOrders={orders || []} />
        </div>
    )
}
