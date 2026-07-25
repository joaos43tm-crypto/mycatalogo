'use client'

import { useCart } from '@/store/use-cart'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AddToCartButtonProps {
    product: {
        id: string
        name: string
        price: number
        image: string | null
        stock: number
    }
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
    const { addItem } = useCart()

    function handleAdd() {
        addItem({ ...product, quantity: 1 })
    }

    return (
        <Button
            size="icon"
            onClick={handleAdd}
            className="rounded-full h-12 w-12 shadow-sm transition-all hover:scale-105 active:scale-95"
            disabled={product.stock === 0}
        >
            <Plus className="h-5 w-5" />
            <span className="sr-only">Adicionar</span>
        </Button>
    )
}
