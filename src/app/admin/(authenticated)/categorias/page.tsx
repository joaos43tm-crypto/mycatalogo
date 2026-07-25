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
import { deleteCategoryAction } from '@/app/actions/categories'
import { Badge } from '@/components/ui/badge'

export default async function CategoriesPage() {
    const supabase = await createClient()

    const { data: categories } = await supabase
        .from('categories')
        .select('*')
        .is('deleted_at', null)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false })

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Categorias</h1>
                    <p className="text-neutral-600 mt-1">Gerencie os departamentos da sua loja</p>
                </div>
                <Button>
                    <Link href="/admin/categorias/novo">Nova Categoria</Link>
                </Button>
            </div>

            <div className="border rounded-lg bg-white overflow-hidden shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nome</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {categories?.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center h-24 text-neutral-500">
                                    Nenhuma categoria encontrada.
                                </TableCell>
                            </TableRow>
                        ) : (
                            categories?.map((cat) => (
                                <TableRow key={cat.id}>
                                    <TableCell className="font-medium">{cat.name}</TableCell>
                                    <TableCell>
                                        {cat.active ? (
                                            <Badge className="bg-green-100 text-green-800 hover:bg-green-100 uppercase text-xs">Ativa</Badge>
                                        ) : (
                                            <Badge variant="secondary" className="uppercase text-xs">Inativa</Badge>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-right flex justify-end gap-2">
                                        <form action={async () => {
                                            'use server'
                                            await deleteCategoryAction(cat.id)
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
