'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { customerRegisterAction } from '@/app/actions/customer-auth'
import Link from 'next/link'

export default function CustomerRegisterPage() {
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const formData = new FormData(e.currentTarget)
        const result = await customerRegisterAction(formData)

        if (result?.error) {
            setError(result.error)
            setLoading(false)
        } else {
            router.push('/')
            router.refresh()
        }
    }

    return (
        <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-sm border border-neutral-200">
            <h1 className="text-2xl font-semibold mb-2 text-center text-neutral-900">Criar uma conta</h1>
            <p className="text-sm text-neutral-500 text-center mb-6">Preencha seus dados para continuar</p>

            <form onSubmit={handleSubmit} method="POST" className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-neutral-700">Nome completo</label>
                    <Input type="text" name="name" required />
                </div>
                <div>
                    <label className="text-sm font-medium text-neutral-700">CPF (Apenas números)</label>
                    <Input type="text" name="cpf" maxLength={11} required placeholder="00000000000" />
                </div>
                <div>
                    <label className="text-sm font-medium text-neutral-700">Telefone (com DDD)</label>
                    <Input type="tel" name="phone" required placeholder="11999999999" />
                </div>
                <div>
                    <label className="text-sm font-medium text-neutral-700">Senha</label>
                    <Input type="password" name="password" required />
                </div>
                <div>
                    <label className="text-sm font-medium text-neutral-700">Confirmar Senha</label>
                    <Input type="password" name="confirm_password" required />
                </div>

                {error && <p className="text-sm text-red-600 font-medium">{error}</p>}

                <div className="flex items-center space-x-2 text-sm text-neutral-600 py-2">
                    <input type="checkbox" id="terms" required className="rounded border-neutral-300" />
                    <label htmlFor="terms">Li e aceito os Termos de Uso</label>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Criando conta...' : 'Criar conta'}
                </Button>
            </form>

            <div className="mt-6 text-center text-sm text-neutral-600">
                Já tem uma conta?{' '}
                <Link href="/login" className="text-primary font-medium hover:underline">
                    Fazer login
                </Link>
            </div>
        </div>
    )
}
