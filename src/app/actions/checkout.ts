'use server'

import { createAdminClient } from '@/utils/supabase/server'
import { getClientSession } from '@/lib/jwt'
import { CartItem } from '@/store/use-cart'

export async function createOrder(items: CartItem[]) {
    if (!items || items.length === 0) {
        return { error: 'O carrinho está vazio.' }
    }

    const session = await getClientSession()

    if (!session) {
        return { error: 'Unauthorized' }
    }

    const supabase = await createAdminClient()

    // 1. Calculate totals (trusting client prices for this MVP as per PRD)
    const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
    const total = subtotal // Add logic for discount if necessary in future

    // 2. Obtain Settings (store whatsapp)
    const { data: settings } = await supabase
        .from('settings')
        .select('whatsapp')
        .limit(1)
        .single()

    const storePhone = settings?.whatsapp

    if (!storePhone) {
        return { error: 'Número de WhatsApp da loja não configurado.' }
    }

    // 3. Create Order
    const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert([{
            customer_id: session.id,
            subtotal,
            total,
            status: 'draft',
            whatsapp_sent: false
        }])
        .select('id, order_number')
        .single()

    if (orderError || !order) {
        console.error('Error creating order:', orderError)
        return { error: 'Erro ao criar pedido.' }
    }

    // 4. Create Order Items
    const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        unit_price: item.price,
        total: item.price * item.quantity
    }))

    const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

    if (itemsError) {
        console.error('Error creating order items:', itemsError)
        // Optionally, we could rollback the order creation or handle partial failures.
        // For MVP, we pass the error.
        return { error: 'Erro ao registrar itens do pedido.' }
    }

    return {
        success: true,
        orderId: order.id,
        orderNumber: order.order_number,
        storePhone
    }
}
