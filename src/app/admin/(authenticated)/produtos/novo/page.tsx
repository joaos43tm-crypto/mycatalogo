import { createClient } from '@/utils/supabase/server'
import ProductForm from './product-form'

export default async function NewProductPage() {
    const supabase = await createClient()

    const { data: categories } = await supabase
        .from('categories')
        .select('id, name')
        .is('deleted_at', null)
        .order('name', { ascending: true })

    return (
        <div className="p-8 max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">Novo Produto</h1>
                <p className="text-neutral-600 mt-1">Preencha os detalhes e insira as imagens do produto</p>
            </div>

            <ProductForm categories={categories || []} />
        </div>
    )
}
