'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createCategoryAction } from '@/app/actions/categories'
import { useState } from 'react'
import Link from 'next/link'

export default function NewCategoryPage() {
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        setError(null)
        const result = await createCategoryAction(formData)
        if (result?.error) {
            setError(result.error)
            setLoading(false)
        }
    }

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">Nova Categoria</h1>
                <p className="text-neutral-600 mt-1">Crie um novo departamento na sua loja</p>
            </div>

            <form action={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg border shadow-sm">
                <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Nome da Categoria
                    </label>
                    <Input name="name" placeholder="Ex: Maquiagens" required autoFocus />
                </div>

                <div className="flex items-center gap-2">
                    <input type="checkbox" name="active" defaultChecked id="active-cb" className="rounded border-neutral-300 w-4 h-4 text-primary" />
                    <label htmlFor="active-cb" className="text-sm font-medium text-neutral-700">Categoria Ativa no Site</label>
                </div>

                {error && <p className="text-sm text-red-600 font-medium">{error}</p>}

                <div className="flex justify-end gap-4 border-t pt-4">
                    <Button variant="outline" type="button">
                        <Link href="/admin/categorias">Cancelar</Link>
                    </Button>
                    <Button type="submit" disabled={loading}>
                        {loading ? 'Salvando...' : 'Salvar Categoria'}
                    </Button>
                </div>
            </form>
        </div>
    )
}
