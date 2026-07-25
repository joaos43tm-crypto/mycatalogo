'use server'

import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { createAdminClient } from '@/utils/supabase/server'
import { encrypt } from '@/lib/jwt'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const registerSchema = z.object({
    name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
    cpf: z.string().length(11, 'CPF deve conter 11 dígitos'),
    phone: z.string().min(10, 'Telefone inválido'),
    password: z.string().min(8, 'A senha deve ter no mínimo 8 caracteres'),
    confirm_password: z.string().min(8, 'Confirmação incorreta'),
}).refine(data => data.password === data.confirm_password, {
    message: 'As senhas não coincidem',
    path: ['confirm_password'],
})

export async function customerRegisterAction(formData: FormData) {
    const data = Object.fromEntries(formData.entries())
    const parsed = registerSchema.safeParse(data)

    if (!parsed.success) {
        return { error: parsed.error.issues[0].message }
    }

    const { name, cpf, phone, password } = parsed.data
    const supabase = await createAdminClient()

    // 1. Checar CPF ou Telefone únicos
    const { data: existingUser } = await supabase
        .from('customers')
        .select('id, cpf, phone')
        .or(`cpf.eq.${cpf},phone.eq.${phone}`)
        .single()

    if (existingUser) {
        if (existingUser.cpf === cpf) {
            return { error: 'Este CPF já está cadastrado.' }
        }
        if (existingUser.phone === phone) {
            return { error: 'Este telefone já está cadastrado.' }
        }
    }

    // 2. Hash Password
    const salt = await bcrypt.genSalt(10)
    const password_hash = await bcrypt.hash(password, salt)

    // 3. Inserir Cliente
    const { data: newUser, error: insertError } = await supabase
        .from('customers')
        .insert([{ name, cpf, phone, password_hash }])
        .select('id, name, phone')
        .single()

    if (insertError || !newUser) {
        return { error: 'Ocorreu um erro ao criar a conta: ' + (insertError?.message || '') }
    }

    // 4. Criar sessão JWT
    const sessionToken = await encrypt({
        id: newUser.id,
        name: newUser.name,
        phone: newUser.phone,
    })

    // 5. Salvar Cookie
    const cookieStore = await cookies()
    cookieStore.set('client_session', sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    })

    return { success: true }
}

const loginSchema = z.object({
    phone: z.string().min(10, 'Telefone inválido'),
    password: z.string().min(1, 'Senha é obrigatória'),
})

export async function customerLoginAction(formData: FormData) {
    const data = Object.fromEntries(formData.entries())
    const parsed = loginSchema.safeParse(data)

    if (!parsed.success) {
        return { error: parsed.error.issues[0].message }
    }

    const { phone, password } = parsed.data
    const supabase = await createAdminClient()

    const { data: customer } = await supabase
        .from('customers')
        .select('id, name, phone, password_hash, active, deleted_at')
        .eq('phone', phone)
        .is('deleted_at', null)
        .single()

    if (!customer) {
        return { error: 'Telefone ou senha inválidos.' } // Generic message
    }

    if (!customer.active) {
        return { error: 'Esta conta está inativa.' }
    }

    const isValid = await bcrypt.compare(password, customer.password_hash)

    if (!isValid) {
        return { error: 'Telefone ou senha inválidos.' } // Generic message
    }

    const sessionToken = await encrypt({
        id: customer.id,
        name: customer.name,
        phone: customer.phone,
    })

    const cookieStore = await cookies()
    cookieStore.set('client_session', sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    })

    return { success: true }
}

export async function customerLogoutAction() {
    const cookieStore = await cookies()
    cookieStore.set('client_session', '', { maxAge: 0 })
    redirect('/login')
}
