import { createClient } from '@/utils/supabase/server'
import ConfiguracoesClient from './client-page'

export const dynamic = 'force-dynamic'

export default async function ConfiguracoesPage() {
    const supabase = await createClient()

    // 1. Obter configs (como tem ID unico ou limit 1)
    const { data: settings } = await supabase.from('settings').select('*').limit(1).single()

    // 2. Obter lista completa de produtos ativos com suas flags featured
    const { data: products } = await supabase
        .from('products')
        .select('id, name, sale_price, featured')
        .eq('active', true)
        .is('deleted_at', null)
        .order('name', { ascending: true })

    return <ConfiguracoesClient settings={settings} products={products || []} />
}
