'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { adminLoginAction } from '@/app/actions/admin-auth'

export default function AdminLoginPage() {
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const formData = new FormData(e.currentTarget)
        const result = await adminLoginAction(null, formData)

        if (result?.error) {
            setError(result.error)
            setLoading(false)
        } else {
            router.push('/admin/dashboard')
            router.refresh()
        }
    }

    return (
        <div className="w-full min-h-screen bg-accent flex justify-center items-center overflow-hidden relative font-sans">
            {/* The Top Primary Green Block spanning behind */}
            <div className="absolute top-0 left-0 right-0 h-[60%] lg:h-[50%] bg-primary flex flex-col items-center justify-start pt-16 sm:pt-24 px-6 text-primary-foreground pb-10"
                style={{ borderBottomLeftRadius: '100px', borderBottomRightRadius: '100px' }}
            >
                {/* Decorative blob / leaves could go here. For now a simple overlapping circle */}
                <div className="absolute -left-16 -top-16 w-64 h-64 bg-primary rounded-full mix-blend-multiply opacity-20 blur-xl"></div>

                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 text-center z-10 w-full max-w-sm text-left">
                    Olá!
                </h1>
                <p className="text-lg opacity-90 z-10 w-full max-w-sm text-left mb-8">
                    Bem-vindo(a) ao painel
                </p>

                {/* SVG decorative plant (a generic decorative SVG) */}
                <svg className="absolute top-10 right-4 lg:right-[calc(50%-200px)] w-32 h-32 text-primary opacity-40" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 22C12 22 20 18 20 12C20 6 12 2 12 2C12 2 4 6 4 12C4 18 12 22 12 22ZM12 4.13601C14.7397 5.67936 18 8.44186 18 12C18 16.0366 14.1205 19.1627 12 20.2443C9.8795 19.1627 6 16.0366 6 12C6 8.44186 9.26027 5.67936 12 4.13601Z" />
                </svg>
            </div>

            {/* Main Login Card - Overlaps the green */}
            <div className="relative z-10 w-full max-w-md px-4 mt-20 md:mt-32">
                <div className="bg-white rounded-[40px] shadow-2xl p-8 sm:p-10 border border-transparent">
                    <h2 className="text-2xl font-bold text-primary mb-8">Login</h2>

                    <form onSubmit={handleSubmit} method="POST" className="space-y-6" id="loginForm">
                        <div className="space-y-4">
                            <div>
                                <Input
                                    type="email"
                                    name="email"
                                    id="emailInput"
                                    required
                                    placeholder=" E-mail"
                                    className="rounded-full bg-neutral-50 border-neutral-100 h-14 px-6 focus-visible:ring-primary"
                                />
                            </div>
                            <div>
                                <Input
                                    type="password"
                                    name="password"
                                    id="passwordInput"
                                    required
                                    placeholder=" Senha"
                                    className="rounded-full bg-neutral-50 border-neutral-100 h-14 px-6 focus-visible:ring-primary"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="text-red-500 text-sm text-center font-medium bg-red-50 p-3 rounded-xl border border-red-100">
                                {error}
                            </div>
                        )}

                        <div className="text-right">
                            <button type="button" className="text-sm font-semibold text-primary hover:underline">
                                Esqueceu a Senha?
                            </button>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground transition-all shadow-md mt-6"
                        >
                            {loading ? 'Validando...' : 'Entrar'}
                        </Button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-neutral-100/60 hidden">
                        <p className="text-center text-sm font-medium text-neutral-400">
                            Não possui conta? <span className="text-primary font-bold">Sign Up</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
