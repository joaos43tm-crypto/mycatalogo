'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { customerLoginAction } from '@/app/actions/customer-auth'
import Link from 'next/link'

export default function CustomerLoginPage() {
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const formData = new FormData(e.currentTarget)
        const result = await customerLoginAction(formData)

        if (result?.error) {
            setError(result.error)
            setLoading(false)
        } else {
            router.push('/')
            router.refresh()
        }
    }

    return (
        <div className="w-full max-w-sm p-6 bg-white rounded-xl shadow-sm border border-neutral-200">
            <h1 className="text-2xl font-semibold mb-2 text-center text-neutral-900">Acesse sua conta</h1>
            <p className="text-sm text-neutral-500 text-center mb-6">Acompanhe seus pedidos e favoritos</p>

            <form onSubmit={handleSubmit} method="POST" className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-neutral-700">Telefone (com DDD)</label>
                    <Input type="tel" name="phone" required placeholder="Ex: 11999999999" />
                </div>
                <div>
                    <label className="text-sm font-medium text-neutral-700">Senha</label>
                    <Input type="password" name="password" required />
                </div>
                {error && <p className="text-sm text-red-600 font-medium">{error}</p>}
                <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Entrando...' : 'Entrar'}
                </Button>
            </form>

            <div className="mt-6 text-center text-sm text-neutral-600">
                Não tem uma conta?{' '}
                <Link href="/cadastro" className="text-primary font-medium hover:underline">
                    Cadastre-se
                </Link>
            </div>
        </div>
    )
}
