'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createProductAction } from '@/app/actions/products'
import { useState } from 'react'
import Link from 'next/link'

interface Category {
    id: string
    name: string
}

export default function ProductForm({ categories }: { categories: Category[] }) {
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [preview, setPreview] = useState<string | null>(null)

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        setError(null)
        const result = await createProductAction(formData)
        if (result?.error) {
            setError(result.error)
            setLoading(false)
        }
    }

    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        if (file) {
            setPreview(URL.createObjectURL(file))
        }
    }

    return (
        <form action={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg border shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Nome do Produto
                    </label>
                    <Input name="name" placeholder="Ex: Batom Matte Vermelho" required autoFocus />
                </div>

                <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Categoria
                    </label>
                    <select name="category_id" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                        <option value="">Selecione uma categoria...</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Preço de Venda (R$)
                    </label>
                    <Input name="sale_price" type="number" step="0.01" min="0" placeholder="Ex: 59.90" required />
                </div>

                <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Estoque
                    </label>
                    <Input name="stock_quantity" type="number" min="0" defaultValue="0" required />
                </div>

                <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Produto Ativo no Site
                    </label>
                    <div className="flex items-center h-10 gap-2">
                        <input type="checkbox" name="active" defaultChecked id="active-cb" className="rounded border-neutral-300 w-4 h-4 text-primary" />
                        <label htmlFor="active-cb" className="text-sm font-medium text-neutral-700">Sim, exibir este produto</label>
                    </div>
                </div>
            </div>

            <div className="border-t pt-6">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Imagem do Produto
                </label>
                <div className="flex items-center gap-6">
                    <div className="w-24 h-24 border-2 border-dashed border-neutral-300 rounded-lg flex items-center justify-center bg-neutral-50 overflow-hidden">
                        {preview ? (
                            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-xs text-neutral-400">Sem Imagem</span>
                        )}
                    </div>
                    <Input type="file" name="image" accept="image/*" onChange={handleImageChange} className="max-w-xs" />
                </div>
            </div>

            {error && <p className="text-sm text-red-600 font-medium bg-red-50 p-3 rounded-md">{error}</p>}

            <div className="flex justify-end gap-4 border-t pt-4">
                <Button variant="outline" type="button">
                    <Link href="/admin/produtos">Cancelar</Link>
                </Button>
                <Button type="submit" disabled={loading}>
                    {loading ? 'Salvando...' : 'Salvar Produto'}
                </Button>
            </div>
        </form>
    )
}
