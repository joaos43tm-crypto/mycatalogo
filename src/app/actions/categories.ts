'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const categorySchema = z.object({
    name: z.string().min(2, 'Nome muito curto'),
    active: z.boolean().default(true),
})

function slugify(text: string) {
    return text
        .toString()
        .normalize('NFD')                   // split an accented letter in the base letter and the acent
        .replace(/[\u0300-\u036f]/g, '')   // remove all previously split accents
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9 ]/g, '')   // remove all chars not letters, numbers and spaces (to be replaced)
        .replace(/\s+/g, '-')
}

export async function createCategoryAction(formData: FormData) {
    const parsed = categorySchema.safeParse({
        name: formData.get('name'),
        active: formData.get('active') === 'on',
    })

    if (!parsed.success) {
        return { error: parsed.error.issues[0].message }
    }

    const { name, active } = parsed.data
    let slug = slugify(name)

    const supabase = await createClient()

    // Make sure slug is unique
    let isUnique = false
    let suffix = 0
    while (!isUnique) {
        const checkSlug = suffix > 0 ? `${slug}-${suffix}` : slug
        const { data } = await supabase.from('categories').select('id').eq('slug', checkSlug).is('deleted_at', null).single()
        if (!data) {
            slug = checkSlug
            isUnique = true
        } else {
            suffix++
        }
    }

    const { error } = await supabase.from('categories').insert([{ name, slug, active }])

    if (error) {
        return { error: 'Ocorreu um erro ao criar a categoria.' }
    }

    revalidatePath('/admin/categorias')
    redirect('/admin/categorias')
}

export async function deleteCategoryAction(id: string) {
    const supabase = await createClient()

    // Soft delete
    const { error } = await supabase
        .from('categories')
        .update({ deleted_at: new Date().toISOString(), active: false })
        .eq('id', id)

    if (error) {
        return { error: 'Erro ao remover categoria' }
    }

    revalidatePath('/admin/categorias')
}
