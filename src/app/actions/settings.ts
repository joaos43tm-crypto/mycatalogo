'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function saveSettingsAction(formData: FormData) {
    const supabase = await createClient()

    const company_name = formData.get('company_name') as string
    const whatsapp = formData.get('whatsapp') as string
    const hero_title = formData.get('hero_title') as string
    const hero_subtitle = formData.get('hero_subtitle') as string

    const { error } = await supabase
        .from('settings')
        .update({
            company_name,
            whatsapp,
            hero_title,
            hero_subtitle,
            updated_at: new Date().toISOString(),
        })
        .neq('id', '00000000-0000-0000-0000-000000000000') // updates the single row

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/')
    revalidatePath('/admin/configuracoes')

    return { success: true }
}

export async function toggleFeaturedProductAction(productId: string, featured: boolean) {
    const supabase = await createClient()

    const { error } = await supabase
        .from('products')
        .update({ featured })
        .eq('id', productId)

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/')
    revalidatePath('/admin/configuracoes')

    return { success: true }
}
