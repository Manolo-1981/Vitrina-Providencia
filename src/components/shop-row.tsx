import { Link } from "@tanstack/react-router"
import { Heart } from "lucide-react"
import { clp, fromPrice, rubroName, type Shop } from "@/data/catalog"
import { useClub, useRubroOpen } from "@/lib/club"

export function ShopRow({ shop, flip = false }: { shop: Shop; flip?: boolean }) {
  const open = useRubroOpen(shop.rubro)
  const saved = useClub((state) => state.saved.includes(shop.slug))
  const toggleSaved = useClub((state) => state.toggleSaved)
  const price = fromPrice(shop)

  return (
    <article className="grid overflow-hidden rounded-card border border-line bg-cream md:grid-cols-2">
      <Link
        to="/local/$slug"
        params={{ slug: shop.slug }}
        className={`block h-full ${flip ? "md:order-2" : ""}`}
      >
        <img
          src={shop.cover}
          alt={`Local ${shop.name} en ${shop.barrio}`}
          className="aspect-photo h-full w-full object-cover md:aspect-auto md:min-h-64"
        />
      </Link>
      <div className="flex flex-col p-5 md:p-8">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-medium uppercase tracking-widest text-clay-ink">
            {rubroName(shop.rubro)}
          </p>
          <button
            type="button"
            aria-pressed={saved}
            aria-label={saved ? `Quitar ${shop.name} de guardados` : `Guardar ${shop.name}`}
            onClick={() => toggleSaved(shop.slug)}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-cream"
          >
            <Heart className={`size-5 ${saved ? "fill-clay text-clay" : "text-ink"}`} aria-hidden />
          </button>
        </div>
        <h2 className="mt-3 font-display text-3xl leading-tight">
          <Link to="/local/$slug" params={{ slug: shop.slug }}>
            {shop.name}
          </Link>
        </h2>
        <p className="mt-2 text-stone">
          {shop.barrio} · {shop.comuna}
        </p>
        <p className="mt-4 line-clamp-3 text-pretty">{shop.about}</p>
        <div className="mt-6 flex items-end justify-between gap-3">
          {open && price != null ? (
            <p className="text-sm">
              Desde <span className="tabular-nums font-medium">{clp(price)}</span>
            </p>
          ) : (
            <p className="text-sm text-stone">Suscripción de este rubro</p>
          )}
          <Link
            to="/local/$slug"
            params={{ slug: shop.slug }}
            className="inline-flex min-h-11 items-center text-sm font-medium text-clay-ink"
          >
            Ver local
          </Link>
        </div>
        {shop.owned ? (
          <p className="mt-3 text-xs text-stone">Publicado en este aparato</p>
        ) : null}
      </div>
    </article>
  )
}
