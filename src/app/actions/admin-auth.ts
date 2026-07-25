'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const adminLoginSchema = z.object({
    email: z.string().email('E-mail inválido'),
    password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres')
})

export async function adminLoginAction(prevState: any, formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const parsed = adminLoginSchema.safeParse({ email, password })

    if (!parsed.success) {
        return { error: parsed.error.issues[0].message }
    }

    const supabase = await createClient()

    console.log('[Auth] Tento logar admin:', email)
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    console.log('[Auth] Resposta Supabase:', { user: data?.user?.id, error: error?.message })

    if (error) {
        return { error: 'Credenciais inválidas. Tente novamente.' }
    }

    return { success: true }
}

export async function adminLogoutAction() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/admin/login')
}
