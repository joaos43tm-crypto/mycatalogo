'use client'

import { useCart } from '@/store/use-cart'
import { ShoppingBag, Trash, Minus, Plus, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useEffect, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import { createOrder } from '@/app/actions/checkout'

export function CartDrawer() {
    const { items, removeItem, updateQuantity, clearCart } = useCart()
    const [mounted, setMounted] = useState(false)
    const [isPending, startTransition] = useTransition()
    const router = useRouter()

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return (
        <Button variant="ghost" size="icon" className="relative group text-neutral-700">
            <ShoppingBag className="h-5 w-5" />
        </Button>
    )

    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
    const totalPrice = items.reduce((acc, item) => acc + (item.price * item.quantity), 0)

    const handleCheckout = () => {
        startTransition(async () => {
            const res = await createOrder(items)

            if (res?.error) {
                if (res.error === 'Unauthorized') {
                    alert("Atenção: Por favor, faça login ou cadastre-se para finalizar o pedido.")
                    router.push('/login')
                } else {
                    alert(`Erro: ${res.error}`)
                }
                return
            }

            if (res?.success) {
                // Generate WhatsApp Text
                const itemsListing = items.map(
                    item => `- ${item.quantity}x ${item.name} (R$ ${item.price.toFixed(2).replace('.', ',')} un.) = R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}`
                ).join('\n')

                const textMessage = `Olá! Gostaria de finalizar o pedido #${res.orderNumber}\n\n*Itens:*\n${itemsListing}\n\n*Valor Total:* R$ ${totalPrice.toFixed(2).replace('.', ',')}\n\nQuais as formas de pagamento?`
                const message = encodeURIComponent(textMessage)

                const waUrl = `https://wa.me/${res.storePhone}?text=${message}`

                window.open(waUrl, '_blank')
                clearCart() // empty cart after success

                alert(`Sucesso! Redirecionando para negociação de #${res.orderNumber}.`)
            }
        })
    }

    return (
        <Sheet>
            <SheetTrigger>
                <Button variant="ghost" size="icon" className="relative group" type="button">
                    <ShoppingBag className="h-5 w-5 text-neutral-700 group-hover:text-neutral-900 transition-colors" />
                    {totalItems > 0 && (
                        <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                            {totalItems}
                        </span>
                    )}
                    <span className="sr-only">Carrinho</span>
                </Button>
            </SheetTrigger>

            <SheetContent className="w-full sm:max-w-md flex flex-col p-4 sm:p-6 bg-white shrink-0">
                <SheetHeader className="mb-6 mt-4">
                    <SheetTitle className="text-2xl font-bold">Seu Carrinho</SheetTitle>
                </SheetHeader>

                {items.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-neutral-500">
                        <ShoppingBag className="h-12 w-12 mb-4 text-neutral-200" />
                        <p className="text-lg font-medium">Bolsa vazia</p>
                        <p className="text-sm">Adicione produtos para continuar.</p>
                    </div>
                ) : (
                    <>
                        <ScrollArea className="flex-1 -mx-4 px-4">
                            <div className="space-y-4">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4 items-center bg-[#F7F7F7] p-3 rounded-2xl">
                                        <div className="h-16 w-16 rounded-xl bg-white overflow-hidden shrink-0 shadow-sm">
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-[10px] text-neutral-400">Sem Foto</div>
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-sm font-semibold text-primary line-clamp-1">{item.name}</h4>
                                            <p className="text-sm font-medium text-muted-foreground mt-0.5">R$ {item.price.toFixed(2).replace('.', ',')}</p>
                                        </div>

                                        <div className="flex items-center gap-1.5 bg-white rounded-full p-1 shadow-sm">
                                            <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-neutral-100" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1 || isPending}>
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                                            <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-neutral-100" onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= item.stock || isPending}>
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                        </div>

                                        <Button variant="ghost" size="icon" className="text-destructive h-8 w-8 shrink-0 hover:bg-red-50 hover:text-red-600 rounded-full" onClick={() => removeItem(item.id)} disabled={isPending}>
                                            <Trash className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>

                        <div className="border-t border-border pt-6 mt-6">
                            <div className="flex items-center justify-between font-bold text-xl text-primary mb-6">
                                <span>Total</span>
                                <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
                            </div>
                            <Button
                                className="w-full h-14 text-base font-semibold rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-[#25D366]/20 transition-all hover:-translate-y-0.5"
                                onClick={handleCheckout}
                                disabled={isPending}
                            >
                                {isPending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                                Enviar Pedido pelo WhatsApp
                            </Button>
                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    )
}
