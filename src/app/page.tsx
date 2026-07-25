import { createClient } from '@/utils/supabase/server'
import { PublicHeader } from '@/components/layout/public-header'
import { AddToCartButton } from '@/components/catalog/add-to-cart-button'
import Link from 'next/link'

// Força ser gerado como componente dinâmico pois produtos mudam de estoque
export const dynamic = 'force-dynamic'

export default async function StorefrontPage() {
  const supabase = await createClient()

  // Buscar configurações da vitrine (Hero Text)
  const { data: settings } = await supabase.from('settings').select('hero_title, hero_subtitle').limit(1).single()
  const title = settings?.hero_title || 'Sua beleza,<br /> na palma da mão.'
  const subtitle = settings?.hero_subtitle || 'Explore nossa seleção exclusiva de cuidados premium. O toque final que transforma o seu dia.'

  const { data: allProducts } = await supabase
    .from('products')
    .select(`
      id,
      name,
      sale_price,
      promotional_price,
      stock_quantity,
      slug,
      featured,
      categories(name),
      product_images(image_url)
    `)
    .eq('active', true)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })

  // Se houver destaque, mostra só destaques. Se não, mostra todos.
  const featuredProds = allProducts?.filter(p => p.featured)
  const products = featuredProds && featuredProds.length > 0 ? featuredProds : allProducts

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans text-foreground">
      <PublicHeader />

      <main className="flex-1">
        {/* Banner Hero Premium */}
        <section className="relative w-full py-20 px-4 md:py-32 flex flex-col items-center justify-center overflow-hidden bg-white rounded-b-[40px] shadow-[0_10px_40px_rgb(0,0,0,0.03)] border-b border-border">
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <h1
              className="text-5xl md:text-7xl font-semibold tracking-tight text-primary mb-6"
              dangerouslySetInnerHTML={{ __html: title }}
            />
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto font-medium">
              {subtitle}
            </p>
          </div>
        </section>

        {/* Product Grid */}
        <section id="produtos" className="container mx-auto px-2 sm:px-4 py-12 md:py-20">
          <div className="flex items-center justify-between mb-8 md:mb-12 px-2">
            <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-primary">Para Você</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-8">
            {products?.map((prod) => {
              const image = prod.product_images && prod.product_images[0] ? prod.product_images[0].image_url : null
              const isPromo = prod.promotional_price && prod.promotional_price < prod.sale_price
              const maxPrice = Number(prod.sale_price)
              const currentPrice = isPromo ? Number(prod.promotional_price) : maxPrice

              return (
                <div key={prod.id} className="group relative bg-card p-2 sm:p-4 rounded-2xl sm:rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border/50 hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300">
                  <Link href={`/produto/${prod.slug}`} className="block relative aspect-[4/5] bg-[#F7F7F7] rounded-xl sm:rounded-3xl overflow-hidden mb-3 md:mb-5">
                    {image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={image}
                        alt={prod.name}
                        className="object-cover w-full h-full object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full text-neutral-400 text-xs sm:text-sm font-medium text-center px-2">Sem Foto</div>
                    )}

                    {/* Badge Promo */}
                    {isPromo && (
                      <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-accent text-accent-foreground text-[9px] sm:text-xs font-semibold px-2 py-1 sm:px-3 sm:py-1.5 rounded-full tracking-wide shadow-sm">
                        Oferta
                      </div>
                    )}

                    {/* Stock logic */}
                    {prod.stock_quantity === 0 && (
                      <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-black/80 backdrop-blur-md text-white text-[9px] sm:text-xs font-semibold px-2 py-1 sm:px-3 sm:py-1.5 rounded-full tracking-wide">
                        Esgotado
                      </div>
                    )}
                  </Link>

                  <div className="px-1 sm:px-2">
                    <p className="text-[9px] sm:text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1 sm:mb-2">
                      {/* @ts-ignore */}
                      {prod.categories?.name || 'Geral'}
                    </p>
                    <Link href={`/produto/${prod.slug}`}>
                      <h3 className="font-semibold text-sm sm:text-lg text-primary line-clamp-1 mb-1 sm:mb-2 hover:underline">
                        {prod.name}
                      </h3>
                    </Link>

                    <div className="flex items-center justify-between mt-3 sm:mt-6 mb-1 sm:mb-2">
                      <div className="flex flex-col">
                        {isPromo && (
                          <span className="text-[10px] sm:text-xs text-muted-foreground line-through font-medium">
                            R$ {maxPrice.toFixed(2).replace('.', ',')}
                          </span>
                        )}
                        <span className="font-bold text-sm sm:text-xl text-primary">
                          R$ {currentPrice.toFixed(2).replace('.', ',')}
                        </span>
                      </div>

                      <div className="scale-75 sm:scale-100 origin-right">
                        <AddToCartButton
                          product={{
                            id: prod.id,
                            name: prod.name,
                            price: currentPrice,
                            image: image,
                            stock: prod.stock_quantity
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {products?.length === 0 && (
            <div className="text-center py-32 text-muted-foreground">
              <p className="text-xl font-medium">Nenhum produto disponível no momento.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="bg-white py-12 mt-auto border-t border-border rounded-t-[40px]">
        <div className="container mx-auto px-4 text-center text-sm font-medium text-muted-foreground">
          &copy; {new Date().getFullYear()} Catálogo Inteligente. Feito com capricho.
        </div>
      </footer>
    </div>
  )
}
