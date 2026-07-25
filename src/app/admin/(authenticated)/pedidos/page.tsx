import { createAdminClient } from '@/utils/supabase/server'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

export const dynamic = 'force-dynamic'

export default async function AdminOrdersPage() {
    const supabase = await createAdminClient()

    const { data: orders, error } = await supabase
        .from('orders')
        .select(`
            *,
            customers:customer_id ( name, phone )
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

            <div className="bg-white rounded-md border shadow-sm overflow-x-auto">
                <Table className="min-w-[600px]">
                    <TableHeader>
                        <TableRow className="bg-neutral-50 hover:bg-neutral-50">
                            <TableHead className="w-[100px]">Número</TableHead>
                            <TableHead>Data</TableHead>
                            <TableHead>Cliente</TableHead>
                            <TableHead>Contato</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {!orders || orders.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-32 text-center text-neutral-500">
                                    Nenhum pedido encontrado.
                                </TableCell>
                            </TableRow>
                        ) : (
                            orders.map((order) => {
                                const customer = (order.customers as any) || {}
                                return (
                                    <TableRow key={order.id}>
                                        <TableCell className="font-medium">#{order.order_number}</TableCell>
                                        <TableCell>{new Date(order.created_at).toLocaleDateString('pt-BR')}</TableCell>
                                        <TableCell>{customer.name || 'Cliente Removido'}</TableCell>
                                        <TableCell>{customer.phone || '-'}</TableCell>
                                        <TableCell>R$ {Number(order.total).toFixed(2).replace('.', ',')}</TableCell>
                                        <TableCell>
                                            <Badge variant={order.status === 'draft' ? 'outline' : 'default'} className="uppercase text-[10px]">
                                                {order.status === 'draft' ? 'PENDENTE' : order.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                )
                            })
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
