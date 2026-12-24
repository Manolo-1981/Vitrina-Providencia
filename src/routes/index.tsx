import { useMemo, useState } from "react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { Search } from "lucide-react"
import { ShopRow } from "@/components/shop-row"
import { btnGhost, btnPrimary } from "@/components/ui"
import { clp, filterShops, PLANS, RUBROS } from "@/data/catalog"
import { useClub, useShops } from "@/lib/club"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Vitrina Providencia" }],
  }),
  component: Home,
})

function Home() {
  const shops = useShops()
  const subs = useClub((state) => state.member?.subs)
  const [query, setQuery] = useState("")
  const shown = useMemo(() => filterShops(shops, query), [shops, query])
  const mensual = PLANS[0]
  const trimestre = PLANS[1]

  return (
    <div className="py-4 md:py-8">
      <div className="-mx-4 overflow-hidden md:mx-0 md:rounded-card">
        <img
          src="/media/hero.jpg"
          alt="Vidrieras de locales en Providencia, al atardecer"
          className="aspect-video w-full object-cover"
        />
      </div>

      <div className="mt-8 grid items-end gap-8 md:grid-cols-[1.4fr_0.8fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-clay-ink">
            Vitrina Providencia
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight md:text-6xl">
            Empresas por rubro, en la vitrina.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-stone">
            Cada local muestra con fotos lo que vende y dónde está. La suscripción es por rubro: abre
            los servicios, el precio y cómo llegar de ese oficio.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/suscripcion" search={{ rubro: "" }} className={btnPrimary}>
              {subs && subs.length > 0 ? "Administrar rubros" : "Suscribirme"}
            </Link>
            <Link to="/publicar" className={btnGhost}>
              Publicar un local
            </Link>
          </div>
        </div>
        <aside className="rounded-card border border-line bg-cream p-5">
          {subs && subs.length > 0 ? (
            <>
              <p className="text-sm text-stone">Tus rubros</p>
              <ul className="mt-3 flex flex-col gap-1">
                {subs.map((sub) => (
                  <li key={sub.rubro} className="font-display text-2xl">
                    {RUBROS.find((rubro) => rubro.slug === sub.rubro)?.name ?? sub.rubro}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-stone">Cada uno abre sus servicios y su mapa.</p>
            </>
          ) : (
            <>
              <p className="text-sm text-stone">Por rubro</p>
              <p className="mt-2 font-display text-4xl tabular-nums">
                {clp(mensual.price)}
                <span className="font-sans text-base font-normal text-stone"> / mes</span>
              </p>
              <p className="mt-2 text-sm text-stone">
                O tres meses por {clp(trimestre.price)}. Se cobra por cada rubro que elijas.
              </p>
            </>
          )}
        </aside>
      </div>

      <label className="mt-8 flex min-h-12 items-center gap-3 rounded-full border border-line bg-cream px-4">
        <Search className="size-5 shrink-0 text-stone" aria-hidden />
        <span className="sr-only">Buscar locales</span>
        <input
          suppressHydrationWarning
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Busca rubro, local, comuna o producto"
          className="w-full bg-transparent py-3 text-base outline-none placeholder:text-stone"
        />
      </label>

      <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0">
        {RUBROS.map((rubro) => (
          <Link
            key={rubro.slug}
            to="/rubro/$slug"
            params={{ slug: rubro.slug }}
            className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-line bg-cream px-4 text-sm"
          >
            {rubro.name}
          </Link>
        ))}
      </div>

      <div className="mt-8 flex items-baseline justify-between gap-3">
        <h2 className="font-display text-3xl">Locales</h2>
        <p className="text-sm tabular-nums text-stone">
          {shown.length === 1 ? "1 local" : `${shown.length} locales`}
        </p>
      </div>

      {shown.length === 0 ? (
        <div className="mt-4 rounded-card border border-line bg-cream p-6">
          <h3 className="font-display text-2xl">Nada con esa búsqueda</h3>
          <p className="mt-2 text-stone">
            Prueba con un rubro, una comuna o un producto. Por ejemplo: miel, lino o Ñuñoa.
          </p>
          <button type="button" className={`${btnGhost} mt-4`} onClick={() => setQuery("")}>
            Limpiar
          </button>
        </div>
      ) : (
        <ul className="mt-4 flex flex-col gap-6">
          {shown.map((shop, index) => (
            <li key={shop.slug}>
              <ShopRow shop={shop} flip={index % 2 === 1} />
            </li>
          ))}
        </ul>
      )}

      <section className="mt-14">
        <h2 className="font-display text-3xl">Cómo entra alguien</h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            ["01", "Elige un rubro", "Café, moda, casa, belleza, despensa u oficio."],
            ["02", "Mira las fotos", "El local y lo que vende, antes de salir de casa."],
            ["03", "Suscríbete al rubro", "Ese pago abre sus servicios, precios y el mapa. Otro rubro, otra suscripción."],
          ].map(([step, title, detail]) => (
            <li key={step} className="rounded-card border border-line bg-cream p-5">
              <p className="text-sm tabular-nums text-clay-ink">{step}</p>
              <h3 className="mt-2 font-display text-2xl">{title}</h3>
              <p className="mt-2 text-sm text-stone">{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <p className="mt-12 max-w-2xl text-sm text-stone">
        Los seis locales de ejemplo son inventados. Si publicas el tuyo, la ficha queda en este
        aparato. Cada suscripción es una demo: no cobra dinero real.
      </p>
    </div>
  )
}
