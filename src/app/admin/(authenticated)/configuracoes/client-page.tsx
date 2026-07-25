'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { saveSettingsAction, toggleFeaturedProductAction } from '@/app/actions/settings'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { toast } from 'sonner'
import { Store, MessageCircle, Type, LayoutTemplate, Star } from 'lucide-react'

export default function ConfiguracoesClient({ settings, products }: { settings: any, products: any[] }) {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    async function handleSaveSettings(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)

        const formData = new FormData(e.currentTarget)
        const result = await saveSettingsAction(formData)

        if (result.error) {
            toast.error('Erro ao salvar as configurações.')
        } else {
            toast.success('Configurações aplicadas com sucesso!')
            router.refresh()
        }

        setLoading(false)
    }

    async function toggleFeatured(productId: string, currentStatus: boolean) {
        const result = await toggleFeaturedProductAction(productId, !currentStatus)
        if (result.error) {
            toast.error('Erro ao atualizar produto.')
        } else {
            toast.success(currentStatus ? 'Produto removido dos destaques' : 'Produto destacado!')
            router.refresh()
        }
    }

    return (
        <div className="space-y-8 max-w-5xl">
            <h1 className="text-3xl font-bold tracking-tight text-primary mb-8">Configurações da Loja</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* General Settings Form */}
                <section className="bg-card rounded-[32px] p-6 shadow-sm border border-border/50">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                        <Store className="w-5 h-5 text-primary" />
                        <h2 className="text-xl font-semibold text-primary">Textos e Loja</h2>
                    </div>

                    <form key={settings?.id || 'new'} onSubmit={handleSaveSettings} className="space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                                    <LayoutTemplate className="w-4 h-4" /> Nome da Loja (Cabeçalho)
                                </label>
                                <Input type="text" name="company_name" defaultValue={settings?.company_name || 'CatálogoPro'} required />
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                                    <MessageCircle className="w-4 h-4 text-green-600" /> WhatsApp para Pedidos
                                </label>
                                <Input type="tel" name="whatsapp" defaultValue={settings?.whatsapp || ''} placeholder="Ex: 5511999999999" required />
                                <p className="text-xs text-muted-foreground mt-1">Inclua o DDI e DDD apenas com números.</p>
                            </div>

                            <div className="pt-4 border-t border-border/50">
                                <h3 className="text-sm font-semibold text-primary mb-4">Apresentação Inicial (Vitrine)</h3>

                                <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                                    <Type className="w-4 h-4" /> Título Principal
                                </label>
                                <Input type="text" name="hero_title" defaultValue={settings?.hero_title || ''} required placeholder="Sua beleza, na palma da mão." />
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                                    <Type className="w-4 h-4" /> Subtítulo (Texto de Apoio)
                                </label>
                                <Textarea name="hero_subtitle" defaultValue={settings?.hero_subtitle || ''} required placeholder="Explore nossa seleção..." rows={3} />
                            </div>

                            <div className="pt-4 border-t border-border/50">
                                <h3 className="text-sm font-semibold text-primary mb-4">Aparência e Cores</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                                            Vitríne (Público)
                                        </label>
                                        <select
                                            name="theme"
                                            defaultValue={settings?.theme || 'teal'}
                                            className="w-full h-10 px-3 rounded-md border border-input bg-transparent text-sm"
                                        >
                                            <option value="teal">Verde Esmeralda</option>
                                            <option value="mint">Verde Água (Mint)</option>
                                            <option value="blush">Rosa Pastel (Feminino)</option>
                                            <option value="lavender">Lilás Pastel</option>
                                            <option value="peach">Pêssego Pastel</option>
                                            <option value="ocean">Azul Oceano</option>
                                            <option value="amber">Âmbar</option>
                                            <option value="onyx">Preto Ônix</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-neutral-700 mb-2">
                                            Painel Admin
                                        </label>
                                        <select
                                            name="admin_theme"
                                            defaultValue={settings?.admin_theme || 'teal'}
                                            className="w-full h-10 px-3 rounded-md border border-input bg-transparent text-sm"
                                        >
                                            <option value="teal">Verde Esmeralda</option>
                                            <option value="mint">Verde Água (Mint)</option>
                                            <option value="blush">Rosa Pastel (Feminino)</option>
                                            <option value="lavender">Lilás Pastel</option>
                                            <option value="peach">Pêssego Pastel</option>
                                            <option value="ocean">Azul Oceano</option>
                                            <option value="amber">Âmbar</option>
                                            <option value="onyx">Preto Ônix</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Button type="submit" disabled={loading} className="w-full h-12 text-md rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all">
                            {loading ? 'Salvando...' : 'Salvar Alterações'}
                        </Button>
                    </form>
                </section>

                {/* Featured Products */}
                <section className="bg-card rounded-[32px] p-6 shadow-sm border border-border/50">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                        <Star className="w-5 h-5 text-accent-foreground" />
                        <h2 className="text-xl font-semibold text-primary">Produtos em Destaque</h2>
                    </div>
                    <p className="text-sm text-muted-foreground mb-6">
                        Selecione os produtos que o cliente verá primeiro ao acessar o Catálogo na seção principal.
                    </p>

                    <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                        {products?.map(prod => (
                            <div key={prod.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-2xl border border-border/40 hover:bg-muted/40 transition-colors">
                                <div className="flex items-center gap-4">
                                    <input
                                        type="checkbox"
                                        id={prod.id}
                                        checked={prod.featured || false}
                                        onChange={() => toggleFeatured(prod.id, prod.featured)}
                                        className="w-5 h-5 rounded border-neutral-300 text-primary focus:ring-primary accent-primary"
                                    />
                                    <div className="flex flex-col">
                                        <label htmlFor={prod.id} className="text-sm font-medium cursor-pointer">
                                            {prod.name}
                                        </label>
                                        <span className="text-xs text-muted-foreground">R$ {Number(prod.sale_price).toFixed(2).replace('.', ',')}</span>
                                    </div>
                                </div>
                                {prod.featured && (
                                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                                )}
                            </div>
                        ))}
                        {(!products || products.length === 0) && (
                            <p className="text-sm text-center text-muted-foreground py-8">Nenhum produto cadastrado na base.</p>
                        )}
                    </div>
                </section>
            </div>
        </div>
    )
}
