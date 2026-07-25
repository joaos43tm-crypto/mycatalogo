import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
    id: string
    name: string
    price: number
    image: string | null
    quantity: number
    stock: number
}

interface CartStore {
    items: CartItem[]
    addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void
    removeItem: (id: string) => void
    updateQuantity: (id: string, quantity: number) => void
    clearCart: () => void
}

export const useCart = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (item) => {
                const currentItems = get().items
                const existingItem = currentItems.find((i) => i.id === item.id)

                if (existingItem) {
                    const newQty = existingItem.quantity + (item.quantity || 1)
                    if (newQty > item.stock) return

                    set({
                        items: currentItems.map((i) =>
                            i.id === item.id ? { ...i, quantity: newQty } : i
                        ),
                    })
                } else {
                    set({
                        items: [...currentItems, { ...item, quantity: item.quantity || 1 }],
                    })
                }
            },
            removeItem: (id) => {
                set({ items: get().items.filter((i) => i.id !== id) })
            },
            updateQuantity: (id, quantity) => {
                set({
                    items: get().items.map((i) =>
                        i.id === id ? { ...i, quantity: Math.min(Math.max(1, quantity), i.stock) } : i
                    ),
                })
            },
            clearCart: () => set({ items: [] }),
        }),
        {
            name: 'cart-storage',
        }
    )
)
