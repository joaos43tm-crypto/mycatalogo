'use server'

import { createAdminClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateOrderStatus(orderId: string, newStatus: string) {
    const supabase = await createAdminClient()

    const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId)

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/admin/pedidos')
    revalidatePath('/minha-conta')
    return { success: true }
}

export async function saveOrderChanges(
    orderId: string,
    newStatus: string,
    canceledIds: string[],
    newTotal: number
) {
    const supabase = await createAdminClient()

    // 1. Update the order status and total
    const { error: orderError } = await supabase
        .from('orders')
        .update({
            status: newStatus,
            total: newTotal,
            subtotal: newTotal
        })
        .eq('id', orderId)

    if (orderError) {
        return { error: 'Erro ao atualizar pedido: ' + orderError.message }
    }

    // 2. Remove the selected items if any
    if (canceledIds.length > 0) {
        const { error: itemsError } = await supabase
            .from('order_items')
            .delete()
            .in('id', canceledIds)

        if (itemsError) {
            return { error: 'Erro ao remover itens: ' + itemsError.message }
        }
    }

    revalidatePath('/admin/pedidos')
    revalidatePath('/minha-conta')
    return { success: true }
}
