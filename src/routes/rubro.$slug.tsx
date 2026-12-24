import { createFileRoute } from "@tanstack/react-router"
import { Missing } from "@/components/missing"
import { ShopRow } from "@/components/shop-row"
import { rubroBySlug } from "@/data/catalog"
import { useShops } from "@/lib/club"

export const Route = createFileRoute("/rubro/$slug")({
  head: ({ params }) => ({
    meta: [{ title: `${rubroBySlug(params.slug)?.name ?? "Rubro"} — Vitrina Providencia` }],
  }),
  component: RubroPage,
})

function RubroPage() {
  const { slug } = Route.useParams()
  const rubro = rubroBySlug(slug)
  const shops = useShops().filter((shop) => shop.rubro === slug)

  if (!rubro) {
    return (
      <Missing
        title="Ese rubro no está"
        body="Vuelve al directorio y elige café, moda, casa, belleza, despensa u oficio."
      />
    )
  }

  return (
    <div className="py-8">
      <p className="text-xs font-medium uppercase tracking-widest text-clay-ink">Rubro</p>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">{rubro.name}</h1>
      <p className="mt-3 max-w-xl text-stone">{rubro.line}</p>
      {shops.length === 0 ? (
        <div className="mt-8 rounded-card border border-line bg-cream p-6">
          <h2 className="font-display text-2xl">Todavía no hay locales aquí</h2>
          <p className="mt-2 text-stone">
            Si el tuyo es de este rubro, publícalo con fotos del lugar y de lo que vendes.
          </p>
        </div>
      ) : (
        <ul className="mt-8 flex flex-col gap-6">
          {shops.map((shop, index) => (
            <li key={shop.slug}>
              <ShopRow shop={shop} flip={index % 2 === 1} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
