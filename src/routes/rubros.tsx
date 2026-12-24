import { createFileRoute, Link } from "@tanstack/react-router"
import { RUBROS } from "@/data/catalog"
import { useShops } from "@/lib/club"

export const Route = createFileRoute("/rubros")({
  head: () => ({ meta: [{ title: "Rubros — Vitrina Providencia" }] }),
  component: RubrosPage,
})

function RubrosPage() {
  const shops = useShops()

  return (
    <div className="py-8">
      <p className="text-xs font-medium uppercase tracking-widest text-clay-ink">Directorio</p>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">Rubros</h1>
      <p className="mt-3 max-w-xl text-stone">
        Elige un oficio y mira los locales que muestran su trabajo con fotografías.
      </p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {RUBROS.map((rubro) => {
          const count = shops.filter((shop) => shop.rubro === rubro.slug).length
          return (
            <li key={rubro.slug}>
              <Link
                to="/rubro/$slug"
                params={{ slug: rubro.slug }}
                className="flex min-h-20 items-center justify-between gap-4 py-4"
              >
                <span>
                  <span className="block font-display text-2xl">{rubro.name}</span>
                  <span className="mt-1 block text-sm text-stone">{rubro.line}</span>
                </span>
                <span className="shrink-0 text-sm tabular-nums text-stone">
                  {count === 1 ? "1 local" : `${count} locales`}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
