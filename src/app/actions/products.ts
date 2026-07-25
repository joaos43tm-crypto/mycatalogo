'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'

function slugify(text: string) {
    return text
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9 ]/g, '')
        .replace(/\s+/g, '-')
}

const productSchema = z.object({
    name: z.string().min(2, 'Nome muito curto'),
    category_id: z.string().uuid('Categoria inválida'),
    sale_price: z.number().min(0, 'Preço não pode ser negativo'),
    stock_quantity: z.number().min(0).default(0),
    active: z.boolean().default(true),
})

export async function createProductAction(formData: FormData) {
    const supabase = await createClient()

    // Extract raw values
    const rawName = formData.get('name') as string
    const rawCategoryId = formData.get('category_id') as string
    const rawSalePrice = parseFloat((formData.get('sale_price') as string) || '0')
    const rawStock = parseInt((formData.get('stock_quantity') as string) || '0', 10)
    const rawActive = formData.get('active') === 'on'
    const file = formData.get('image') as File | null

    // Validate
    const parsed = productSchema.safeParse({
        name: rawName,
        category_id: rawCategoryId,
        sale_price: rawSalePrice,
        stock_quantity: rawStock,
        active: rawActive
    })

    if (!parsed.success) {
        return { error: parsed.error.issues[0].message }
    }

    const { name, category_id, sale_price, stock_quantity, active } = parsed.data
    let slug = slugify(name)

    // Ensure unique slug
    let isUnique = false
    let suffix = 0
    while (!isUnique) {
        const checkSlug = suffix > 0 ? `${slug}-${suffix}` : slug
        const { data } = await supabase.from('products').select('id').eq('slug', checkSlug).is('deleted_at', null).single()
        if (!data) {
            slug = checkSlug
            isUnique = true
        } else {
            suffix++
        }
    }

    // 1. Inserir Produto
    const { data: newProduct, error: insertError } = await supabase
        .from('products')
        .insert([{ name, slug, category_id, sale_price, stock_quantity, active }])
        .select('id')
        .single()

    if (insertError || !newProduct) {
        return { error: 'Ocorreu um erro ao cadastrar o produto.' }
    }

    // 2. Upload da Imagem se existir
    if (file && file.size > 0) {
        const ext = file.name.split('.').pop()
        const fileName = `${newProduct.id}-${Date.now()}.${ext}`

        const { error: uploadError } = await supabase.storage
            .from('produtos')
            .upload(fileName, file, { cacheControl: '3600', upsert: false })

        if (!uploadError) {
            const { data: publicUrlData } = supabase.storage.from('produtos').getPublicUrl(fileName)

            await supabase.from('product_images').insert([{
                product_id: newProduct.id,
                image_url: publicUrlData.publicUrl,
                is_cover: true
            }])
        }
    }

    revalidatePath('/admin/produtos')
    redirect('/admin/produtos')
}

export async function deleteProductAction(id: string) {
    const supabase = await createClient()

    // Soft delete product
    const { error } = await supabase
        .from('products')
        .update({ deleted_at: new Date().toISOString(), active: false })
        .eq('id', id)

    if (error) {
        return { error: 'Erro ao remover o produto' }
    }

    revalidatePath('/admin/produtos')
}
