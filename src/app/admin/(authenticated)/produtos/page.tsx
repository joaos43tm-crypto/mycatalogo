import { createClient } from '@/utils/supabase/server'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { deleteProductAction } from '@/app/actions/products'
import { Badge } from '@/components/ui/badge'

export default async function ProductsPage() {
    const supabase = await createClient()

    // Fetch products with their primary category and cover image
    const { data: products } = await supabase
        .from('products')
        .select(`
      id,
      name,
      sale_price,
      stock_quantity,
      active,
      categories(name),
      product_images(image_url)
    `)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Produtos</h1>
                    <p className="text-neutral-600 mt-1">Gerencie o seu catálogo principal</p>
                </div>
                <Button>
                    <Link href="/admin/produtos/novo">Novo Produto</Link>
                </Button>
            </div>

            <div className="border rounded-lg bg-white overflow-hidden shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Produto</TableHead>
                            <TableHead>Categoria</TableHead>
                            <TableHead>Preço</TableHead>
                            <TableHead>Estoque</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products?.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center h-24 text-neutral-500">
                                    Nenhum produto cadastrado.
                                </TableCell>
                            </TableRow>
                        ) : (
                            products?.map((prod) => (
                                <TableRow key={prod.id}>
                                    <TableCell className="font-medium flex items-center gap-3">
                                        {prod.product_images && prod.product_images[0] ? (
                                            <img src={prod.product_images[0].image_url} alt={prod.name} className="w-10 h-10 object-cover rounded-md border" />
                                        ) : (
                                            <div className="w-10 h-10 bg-neutral-100 rounded-md border flex items-center justify-center text-xs text-neutral-400">Sem Foto</div>
                                        )}
                                        {prod.name}
                                    </TableCell>
                                    <TableCell className="text-neutral-600">
                                        {/* @ts-ignore */}
                                        {prod.categories?.name || 'Sem categoria'}
                                    </TableCell>
                                    <TableCell>R$ {Number(prod.sale_price).toFixed(2).replace('.', ',')}</TableCell>
                                    <TableCell>{prod.stock_quantity}</TableCell>
                                    <TableCell>
                                        {prod.active ? (
                                            <Badge className="bg-green-100 text-green-800 hover:bg-green-100 uppercase text-xs">Ativo</Badge>
                                        ) : (
                                            <Badge variant="secondary" className="uppercase text-xs">Inativo</Badge>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-right flex justify-end gap-2">
                                        <form action={async () => {
                                            'use server'
                                            await deleteProductAction(prod.id)
                                        }}>
                                            <Button variant="ghost" size="sm" className="text-red-500 font-medium">Excluir</Button>
                                        </form>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
