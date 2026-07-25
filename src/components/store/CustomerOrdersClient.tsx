'use client'

import { useState } from 'react'
import { Package, Clock, CheckCircle, XCircle, ChevronDown, ChevronUp } from 'lucide-react'

export function CustomerOrdersClient({ orders }: { orders: any[] }) {
    const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null)

    const toggleExpand = (id: string) => {
        setExpandedOrderId(expandedOrderId === id ? null : id)
    }

    const translateStatus = (status: string) => {
        switch (status) {
            case 'paid': return 'Pagamento Confirmado'
            case 'delivered': return 'Entregue'
            case 'canceled': return 'Cancelado'
            case 'draft':
            default: return 'Pendente'
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'paid':
                return <CheckCircle className="w-4 h-4 text-blue-600" />
            case 'delivered':
                return <CheckCircle className="w-4 h-4 text-emerald-600" />
            case 'canceled':
                return <XCircle className="w-4 h-4 text-red-600" />
            case 'draft':
            default:
                return <Clock className="w-4 h-4 text-accent-foreground" />
        }
    }

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'paid': return 'bg-blue-100 text-blue-800'
            case 'delivered': return 'bg-emerald-100 text-emerald-800'
            case 'canceled': return 'bg-red-100 text-red-800'
            case 'draft':
            default: return 'bg-accent text-accent-foreground'
        }
    }

    return (
        <div className="space-y-6">
            {orders.map((order) => {
                const date = new Date(order.created_at).toLocaleDateString('pt-BR', {
                    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
                })

                const isExpanded = expandedOrderId === order.id
                const statusStyles = getStatusStyles(order.status)
                const statusIcon = getStatusIcon(order.status)

                return (
                    <div key={order.id} className="bg-card rounded-3xl p-6 shadow-sm border border-border/50 hover:shadow-md transition-all flex flex-col">
                        <div
                            className="flex flex-col sm:flex-row justify-between sm:items-center cursor-pointer gap-4 group"
                            onClick={() => toggleExpand(order.id)}
                        >
                            <div>
                                <p className="text-sm text-muted-foreground font-medium mb-1 group-hover:text-primary transition-colors">
                                    Pedido #{order.order_number}
                                </p>
                                <p className="text-xs text-muted-foreground">{date}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${statusStyles}`}>
                                    {statusIcon}
                                    {translateStatus(order.status)}
                                </div>
                                <div className="text-muted-foreground">
                                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                </div>
                            </div>
                        </div>

                        {/* Detalhes Expandidos (Produtos e Total) */}
                        {isExpanded && (
                            <div className="mt-6 pt-6 border-t border-border/50 animate-in slide-in-from-top-2 fade-in duration-200">
                                <h4 className="text-sm font-semibold text-neutral-800 mb-4 flex items-center">
                                    <Package className="w-4 h-4 mr-2" /> Itens do Pedido
                                </h4>
                                <div className="space-y-3 mb-6 bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
                                    {order.order_items?.map((item: any, idx: number) => (
                                        <div key={idx} className="flex justify-between items-center text-sm p-2">
                                            <div className="flex items-center gap-2">
                                                <div className="bg-white border rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs text-primary shadow-sm shrink-0">
                                                    {item.quantity}
                                                </div>
                                                <span className="font-medium text-neutral-700">
                                                    {item.products?.name}
                                                </span>
                                            </div>
                                            <span className="font-medium text-neutral-500">
                                                R$ {Number(item.unit_price * item.quantity).toFixed(2).replace('.', ',')}
                                            </span>
                                        </div>
                                    ))}
                                    {(!order.order_items || order.order_items.length === 0) && (
                                        <p className="text-sm text-neutral-500">Nenhum produto (ou itens removidos).</p>
                                    )}
                                </div>

                                <div className="flex justify-between items-center pt-2">
                                    <span className="text-sm font-medium text-muted-foreground">Valor Total do Pedido</span>
                                    <span className="text-2xl font-bold text-primary">R$ {Number(order.total).toFixed(2).replace('.', ',')}</span>
                                </div>
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
    )
}
