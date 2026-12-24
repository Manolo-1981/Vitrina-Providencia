import { createFileRoute, Link } from "@tanstack/react-router"
import { ShopRow } from "@/components/shop-row"
import { btnPrimary } from "@/components/ui"
import { useClub, useShops } from "@/lib/club"

export const Route = createFileRoute("/guardados")({
  head: () => ({ meta: [{ title: "Guardados — Vitrina Providencia" }] }),
  component: GuardadosPage,
})

function GuardadosPage() {
  const shops = useShops()
  const saved = useClub((state) => state.saved)
  const rows = [...saved]
    .reverse()
    .map((slug) => shops.find((shop) => shop.slug === slug))
    .filter((shop) => shop != null)

  return (
    <div className="py-8">
      <h1 className="font-display text-4xl md:text-5xl">Guardados</h1>
      <p className="mt-3 max-w-xl text-stone">
        El corazón de cada ficha deja el local aquí, en este aparato.
      </p>
      {rows.length === 0 ? (
        <div className="mt-8 rounded-card border border-line bg-cream p-6">
          <h2 className="font-display text-2xl">Todavía no guardas locales</h2>
          <p className="mt-2 text-stone">Recorre la vitrina y marca los que quieras volver a ver.</p>
          <Link to="/" className={`${btnPrimary} mt-5`}>
            Explorar
          </Link>
        </div>
      ) : (
        <ul className="mt-8 flex flex-col gap-6">
          {rows.map((shop, index) => (
            <li key={shop.slug}>
              <ShopRow shop={shop} flip={index % 2 === 1} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
