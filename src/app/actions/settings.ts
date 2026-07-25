'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function saveSettingsAction(formData: FormData) {
    const supabase = await createClient()

    const company_name = formData.get('company_name') as string
    const whatsapp = formData.get('whatsapp') as string
    const hero_title = formData.get('hero_title') as string
    const hero_subtitle = formData.get('hero_subtitle') as string
    const theme = formData.get('theme') as string || 'teal'
    const admin_theme = formData.get('admin_theme') as string || 'teal'

    const { data: existingSettings } = await supabase.from('settings').select('id').limit(1).single()

    let error;

    if (existingSettings?.id) {
        // Update existing row
        const { error: updateError } = await supabase
            .from('settings')
            .update({
                company_name,
                whatsapp,
                hero_title,
                hero_subtitle,
                theme,
                admin_theme,
                updated_at: new Date().toISOString(),
            })
            .eq('id', existingSettings.id)
        error = updateError
    } else {
        // Insert new row
        const { error: insertError } = await supabase
            .from('settings')
            .insert({
                company_name,
                whatsapp,
                hero_title,
                hero_subtitle,
                theme,
                admin_theme,
                updated_at: new Date().toISOString(),
            })
        error = insertError
    }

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
