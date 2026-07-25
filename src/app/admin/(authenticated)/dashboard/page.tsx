import { createAdminClient } from '@/utils/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, Users, ShoppingCart, DollarSign } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
    const supabase = await createAdminClient()

    // Aggregate queries 
    const [{ count: productsCount }, { count: customersCount }, { count: ordersCount }, { data: orders }] = await Promise.all([
        supabase.from('products').select('*', { count: 'exact', head: true }).is('deleted_at', null),
        supabase.from('customers').select('*', { count: 'exact', head: true }).is('deleted_at', null),
        supabase.from('orders').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('total')
    ])

    const totalRevenue = orders?.reduce((sum, order) => sum + (Number(order.total) || 0), 0) || 0

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Dashboard Administrativo</h1>
                <p className="text-neutral-500 mt-2">Uma visão geral do desempenho da sua loja e métricas SQL.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-neutral-600">Total de Pedidos</CardTitle>
                        <ShoppingCart className="h-4 w-4 text-neutral-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{ordersCount || 0}</div>
                        <p className="text-xs text-neutral-500 mt-1">Pedidos registrados</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-neutral-600">Faturamento Total</CardTitle>
                        <DollarSign className="h-4 w-4 text-neutral-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">R$ {totalRevenue.toFixed(2).replace('.', ',')}</div>
                        <p className="text-xs text-neutral-500 mt-1">Soma de todos os pedidos</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-neutral-600">Clientes Ativos</CardTitle>
                        <Users className="h-4 w-4 text-neutral-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{customersCount || 0}</div>
                        <p className="text-xs text-neutral-500 mt-1">Registrados na plataforma</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-neutral-600">Produtos</CardTitle>
                        <Package className="h-4 w-4 text-neutral-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{productsCount || 0}</div>
                        <p className="text-xs text-neutral-500 mt-1">Disponíveis no catálogo</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
