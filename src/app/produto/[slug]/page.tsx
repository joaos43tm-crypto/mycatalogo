import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import { PublicHeader } from '@/components/layout/public-header'
import { AddToCartButton } from '@/components/catalog/add-to-cart-button'

export const dynamic = 'force-dynamic'

export default async function ProductDetailPage({
    params
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const supabase = await createClient()

    const { data: product } = await supabase
        .from('products')
        .select(`
      *,
      categories(name),
      product_images(image_url)
    `)
        .eq('slug', slug)
        .single()

    if (!product) {
        notFound()
    }

    const image = product.product_images && (product.product_images as any)[0] ? (product.product_images as any)[0].image_url : null
    const isPromo = product.promotional_price && product.promotional_price < product.sale_price
    const maxPrice = Number(product.sale_price)
    const currentPrice = isPromo ? Number(product.promotional_price) : maxPrice

    return (
        <div className="min-h-screen bg-background flex flex-col font-sans text-foreground pb-20">
            <PublicHeader />

            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
                    {/* Image Section */}
                    <div className="relative">
                        <div className="aspect-[4/5] md:aspect-square bg-[#F7F7F7] rounded-[40px] overflow-hidden shadow-sm border border-border/40 relative">
                            {image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={image}
                                    alt={product.name}
                                    className="object-cover w-full h-full object-center"
                                />
                            ) : (
                                <div className="flex items-center justify-center w-full h-full text-neutral-400 text-lg font-medium">Sem Foto</div>
                            )}

                            {isPromo && (
                                <div className="absolute top-6 left-6 bg-accent text-accent-foreground text-sm font-semibold px-4 py-2 rounded-full tracking-wide shadow-sm">
                                    Oferta
                                </div>
                            )}
                        </div>

                        {/* Features pills - based on reference images */}
                        <div className="flex justify-center gap-4 mt-8 flex-wrap">
                            <div className="flex flex-col items-center justify-center bg-white rounded-2xl w-24 h-24 shadow-sm border border-border/50">
                                <span className="text-2xl mb-2">🌿</span>
                                <span className="text-[10px] font-medium text-muted-foreground uppercase text-center leading-tight">Natural<br />Ingredients</span>
                            </div>
                            <div className="flex flex-col items-center justify-center bg-white rounded-2xl w-24 h-24 shadow-sm border border-border/50">
                                <span className="text-2xl mb-2">🐰</span>
                                <span className="text-[10px] font-medium text-muted-foreground uppercase text-center leading-tight">Cruelty<br />Free</span>
                            </div>
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="flex flex-col justify-center">
                        <div className="mb-4">
                            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                                {/* @ts-ignore */}
                                {product.categories?.name || 'Geral'}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight text-primary mb-4 md:mb-6 leading-tight">
                            {product.name}
                        </h1>

                        <div className="flex flex-col flex-wrap mb-6 sm:mb-8 p-4 sm:p-6 bg-[#F7F7F7] rounded-3xl sm:rounded-[32px] w-full sm:w-fit">
                            {isPromo && (
                                <span className="text-base sm:text-lg text-muted-foreground line-through font-medium mb-1">
                                    R$ {maxPrice.toFixed(2).replace('.', ',')}
                                </span>
                            )}
                            <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary tracking-tight">
                                R$ {currentPrice.toFixed(2).replace('.', ',')}
                            </span>
                        </div>

                        <div className="mb-8 md:mb-10 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                            {product.description ? (
                                <p>{product.description}</p>
                            ) : (
                                <p>Nenhuma descrição disponível para este produto. Enriquecido com componentes especiais para proporcionar o melhor resultado.</p>
                            )}
                        </div>

                        <div className="flex items-center gap-6 mt-auto border-t border-border pt-8">
                            <AddToCartButton
                                product={{
                                    id: product.id,
                                    name: product.name,
                                    price: currentPrice,
                                    image: image,
                                    stock: product.stock_quantity
                                }}
                            />
                            <p className="text-sm font-medium text-muted-foreground">Adicionar na bolsa</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
