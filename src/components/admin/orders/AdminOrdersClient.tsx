'use client'

import { useState, useTransition } from 'react'
import { saveOrderChanges } from '@/app/actions/orders'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Search, Loader2, MessageCircle, Package, ArrowRight, CheckCircle, XCircle } from 'lucide-react'
import { toast } from 'sonner'

export function AdminOrdersClient({ initialOrders }: { initialOrders: any[] }) {
    const [selectedOrder, setSelectedOrder] = useState<any | null>(null)
    const [editingOrder, setEditingOrder] = useState<any | null>(null)
    const [canceledIds, setCanceledIds] = useState<string[]>([])
    const [isPending, startTransition] = useTransition()

    const openOrder = (order: any) => {
        setSelectedOrder(order)
        setEditingOrder(JSON.parse(JSON.stringify(order)))
        setCanceledIds([])
    }

    const handleWhatsApp = (phone: string, orderNumber: number) => {
        if (!phone) {
            toast.error('Cliente não possui telefone cadastrado.')
            return
        }
        // Remove spaces and special characters for WhatsApp link
        const cleanPhone = phone.replace(/\D/g, '')
        const message = encodeURIComponent(`Olá! Referente ao seu pedido #${orderNumber}...`)
        window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank')
    }

    const handleChangeStatus = (newStatus: string) => {
        setEditingOrder((prev: any) => prev ? { ...prev, status: newStatus } : null)
    }

    const handleCancelItem = (orderItemId: string) => {
        if (!confirm('Deseja realmente remover/cancelar este item do pedido?')) return;

        setCanceledIds(prev => [...prev, orderItemId])
        setEditingOrder((prev: any) => {
            if (!prev) return null
            const newItems = prev.order_items.filter((it: any) => it.id !== orderItemId)
            const newTotal = newItems.reduce((acc: number, it: any) => acc + (it.unit_price * it.quantity), 0)
            return { ...prev, order_items: newItems, total: newTotal, subtotal: newTotal }
        })
    }

    const handleSaveOrder = () => {
        startTransition(async () => {
            const result = await saveOrderChanges(
                editingOrder.id,
                editingOrder.status,
                canceledIds,
                editingOrder.total
            )

            if (result.error) {
                toast.error('Erro ao salvar alterações: ' + result.error)
            } else {
                toast.success('Pedido atualizado com sucesso!')
                setSelectedOrder(null)
            }
        })
    }

    const translateStatus = (status: string) => {
        switch (status) {
            case 'draft': return 'PENDENTE'
            case 'paid': return 'PAGO'
            case 'delivered': return 'ENTREGUE'
            case 'canceled': return 'CANCELADO'
            default: return status.toUpperCase()
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'paid': return 'bg-blue-100 text-blue-800 border-blue-200'
            case 'delivered': return 'bg-emerald-100 text-emerald-800 border-emerald-200'
            case 'canceled': return 'bg-red-100 text-red-800 border-red-200'
            case 'draft':
            default: return 'bg-neutral-100 text-neutral-800 border-neutral-200'
        }
    }

    return (
        <div className="bg-white rounded-md border shadow-sm overflow-x-auto">
            <Table className="min-w-[700px]">
                <TableHeader>
                    <TableRow className="bg-neutral-50 hover:bg-neutral-50">
                        <TableHead className="w-[100px]">Número</TableHead>
                        <TableHead>Data</TableHead>
                        <TableHead>Cliente</TableHead>
                        <TableHead>Contato</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Ação</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {!initialOrders || initialOrders.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={7} className="h-32 text-center text-neutral-500">
                                Nenhum pedido encontrado.
                            </TableCell>
                        </TableRow>
                    ) : (
                        initialOrders.map((order) => {
                            const customer = (order.customers as any) || {}
                            return (
                                <TableRow key={order.id} className="cursor-pointer hover:bg-neutral-50 transition-colors" onClick={() => openOrder(order)}>
                                    <TableCell className="font-medium">#{order.order_number}</TableCell>
                                    <TableCell>{new Date(order.created_at).toLocaleDateString('pt-BR')}</TableCell>
                                    <TableCell>{customer.name || 'Cliente Removido'}</TableCell>
                                    <TableCell>{customer.phone || '-'}</TableCell>
                                    <TableCell>R$ {Number(order.total).toFixed(2).replace('.', ',')}</TableCell>
                                    <TableCell>
                                        <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${getStatusColor(order.status)}`}>
                                            {translateStatus(order.status)}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" className="h-8">
                                            <span>Detalhes</span>
                                            <ArrowRight className="ml-2 w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            )
                        })
                    )}
                </TableBody>
            </Table>

            {/* Modal de Detalhes do Pedido */}
            <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)}>
                {editingOrder && (
                    <DialogContent className="sm:max-w-xl">
                        <DialogHeader>
                            <DialogTitle className="flex justify-between items-center text-xl">
                                <span>Pedido #{editingOrder.order_number}</span>
                                <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(editingOrder.status)}`}>
                                    {translateStatus(editingOrder.status)}
                                </div>
                            </DialogTitle>
                        </DialogHeader>

                        <div className="py-4 space-y-6">
                            {/* Cliente Info */}
                            <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100 flex justify-between items-start">
                                <div>
                                    <p className="text-sm font-semibold text-neutral-800">
                                        {editingOrder.customers?.name || 'Cliente Removido'}
                                    </p>
                                    <p className="text-sm text-neutral-500 mt-1">
                                        Data: {new Date(editingOrder.created_at).toLocaleString('pt-BR')}
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleWhatsApp(editingOrder.customers?.phone, editingOrder.order_number)}
                                    className="text-green-600 border-green-200 hover:bg-green-50 hover:text-green-700"
                                >
                                    <MessageCircle className="w-4 h-4 mr-2" />
                                    WhatsApp
                                </Button>
                            </div>

                            {/* Produtos */}
                            <div>
                                <h4 className="text-sm font-bold text-neutral-800 mb-3 flex items-center">
                                    <Package className="w-4 h-4 mr-2" /> Produtos Selecionados
                                </h4>
                                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                                    {editingOrder.order_items?.map((item: any, idx: number) => (
                                        <div key={idx} className="flex justify-between items-center text-sm p-3 bg-white border rounded-lg shadow-sm">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-neutral-800">
                                                    {item.quantity}x {item.products?.name}
                                                </span>
                                                <span className="text-xs text-neutral-500 mt-0.5">
                                                    R$ {Number(item.unit_price).toFixed(2).replace('.', ',')} a unidade
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="font-medium text-neutral-700">
                                                    R$ {Number(item.unit_price * item.quantity).toFixed(2).replace('.', ',')}
                                                </span>
                                                <Button variant="ghost" size="icon" className="h-7 w-7 text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => handleCancelItem(item.id)} disabled={isPending}>
                                                    <XCircle className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                    {(!editingOrder.order_items || editingOrder.order_items.length === 0) && (
                                        <p className="text-sm text-neutral-500 italic">Nenhum produto registrado neste pedido.</p>
                                    )}
                                </div>
                            </div>

                            {/* Resumo Total */}
                            <div className="flex justify-between items-center pt-4 border-t">
                                <span className="font-semibold text-neutral-600">Valor Total do Pedido</span>
                                <span className="text-2xl font-bold text-primary">
                                    R$ {Number(editingOrder.total).toFixed(2).replace('.', ',')}
                                </span>
                            </div>

                            {/* Ações de Status */}
                            <div className="pt-4 border-t space-y-3">
                                <p className="text-xs font-semibold text-neutral-500 uppercase">Alterar Status</p>
                                <div className="grid grid-cols-3 gap-2">
                                    <Button
                                        variant={editingOrder.status === 'paid' ? 'default' : 'outline'}
                                        onClick={() => handleChangeStatus('paid')}
                                        disabled={isPending}
                                        className={editingOrder.status === 'paid' ? 'bg-blue-600' : 'border-blue-200 text-blue-700 hover:bg-blue-50'}
                                    >
                                        <CheckCircle className="w-4 h-4 mr-2" />
                                        Pago
                                    </Button>
                                    <Button
                                        variant={editingOrder.status === 'delivered' ? 'default' : 'outline'}
                                        onClick={() => handleChangeStatus('delivered')}
                                        disabled={isPending}
                                        className={editingOrder.status === 'delivered' ? 'bg-emerald-600' : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'}
                                    >
                                        <Package className="w-4 h-4 mr-2" />
                                        Entregue
                                    </Button>
                                    <Button
                                        variant={editingOrder.status === 'canceled' ? 'default' : 'outline'}
                                        onClick={() => handleChangeStatus('canceled')}
                                        disabled={isPending}
                                        className={editingOrder.status === 'canceled' ? 'bg-red-600' : 'border-red-200 text-red-700 hover:bg-red-50'}
                                    >
                                        <XCircle className="w-4 h-4 mr-2" />
                                        Cancelar
                                    </Button>
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end">
                                <Button size="lg" className="px-8 font-bold" onClick={handleSaveOrder} disabled={isPending}>
                                    {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Salvar Alterações
                                </Button>
                            </div>
                        </div>
                    </DialogContent>
                )}
            </Dialog>
        </div>
    )
}
