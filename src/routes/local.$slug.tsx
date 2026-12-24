import { useState } from "react"
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router"
import { Heart, Lock } from "lucide-react"
import { Missing } from "@/components/missing"
import { btnPrimary } from "@/components/ui"
import { clp, mapsUrl, osmEmbed, rubroName, SEED_SHOPS, type Shop } from "@/data/catalog"
import { useClub, useRubroOpen } from "@/lib/club"

export const Route = createFileRoute("/local/$slug")({
  component: LocalPage,
})

function LocalPage() {
  const { slug } = Route.useParams()
  const listings = useClub((state) => state.listings)
  const shop = listings.find((item) => item.slug === slug) ?? SEED_SHOPS.find((item) => item.slug === slug)

  if (!shop) {
    return (
      <Missing
        title="Ese local no está"
        body="Puede que lo hayan quitado de este aparato, o que el enlace esté incompleto."
      />
    )
  }

  return <LocalView shop={shop} />
}

function LocalView({ shop }: { shop: Shop }) {
  const navigate = useNavigate()
  const open = useRubroOpen(shop.rubro)
  const saved = useClub((state) => state.saved.includes(shop.slug))
  const toggleSaved = useClub((state) => state.toggleSaved)
  const removeListing = useClub((state) => state.removeListing)
  const [drop, setDrop] = useState(false)

  return (
    <div className={open ? "py-6" : "py-6 pb-28"}>
      <p className="text-xs font-medium uppercase tracking-widest text-clay-ink">
        {rubroName(shop.rubro)}
      </p>
      <div className="mt-3 flex items-start justify-between gap-3">
        <h1 className="font-display text-4xl leading-tight md:text-6xl">{shop.name}</h1>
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
      <p className="mt-2 text-stone">
        {shop.barrio} · {shop.comuna}
      </p>
      {shop.owned ? <p className="mt-2 text-xs text-stone">Publicado en este aparato</p> : null}

      <img
        src={shop.cover}
        alt={`Fotografía del local ${shop.name}`}
        className="mt-6 aspect-photo w-full rounded-card object-cover md:aspect-video"
      />

      <p className="mt-6 max-w-2xl text-lg">{shop.about}</p>

      <h2 className="mt-10 font-display text-3xl">Lo que ofrecen</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {shop.products.map((product) => (
          <li key={product.id} className="overflow-hidden rounded-card border border-line bg-cream">
            {product.image ? (
              <img
                src={product.image}
                alt={`${product.name} de ${shop.name}`}
                className="aspect-square w-full object-cover"
              />
            ) : null}
            <div className="p-4">
              <h3 className="font-display text-2xl">{product.name}</h3>
              <p className="mt-1 text-sm text-stone">{product.detail}</p>
              <div className="mt-3">
                {open ? (
                  <p className="tabular-nums font-medium">{clp(product.price)}</p>
                ) : (
                  <Link
                    to="/suscripcion"
                    search={{ rubro: shop.rubro }}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-clay-ink"
                  >
                    <Lock className="size-4" aria-hidden />
                    Ver precio
                  </Link>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 font-display text-3xl">El lugar</h2>
      {open ? <PlaceOpen shop={shop} /> : <PlaceLocked shop={shop} />}

      {shop.owned ? (
        <div className="mt-10">
          {drop ? (
            <button
              type="button"
              className={btnPrimary}
              onClick={() => {
                removeListing(shop.slug)
                void navigate({ to: "/" })
              }}
            >
              Confirmar que se quita
            </button>
          ) : (
            <button type="button" className="min-h-11 text-sm text-clay-ink" onClick={() => setDrop(true)}>
              Quitar este local de este aparato
            </button>
          )}
        </div>
      ) : null}

      {!open ? (
        <div className="fixed inset-x-0 bottom-16 z-30 border-t border-line bg-cream px-4 py-3 md:bottom-0">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
            <p className="text-sm">Suscripción de {rubroName(shop.rubro)}</p>
            <Link to="/suscripcion" search={{ rubro: shop.rubro }} className={btnPrimary}>
              Suscribirme
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function PlaceLocked({ shop }: { shop: Shop }) {
  return (
    <div className="mt-4 rounded-card border border-line bg-cream p-6">
      <Lock className="size-5 text-clay" aria-hidden />
      <p className="mt-3 text-sm font-medium uppercase tracking-widest text-clay-ink">
        Suscripción del rubro
      </p>
      <h3 className="mt-2 font-display text-3xl">{rubroName(shop.rubro)}</h3>
      <p className="mt-3 max-w-md text-stone">
        Este rubro se paga aparte. Al suscribirte se abren sus servicios con precio, el horario, el
        teléfono y cómo llegar. Las fotos siguen gratis.
      </p>
      <Link to="/suscripcion" search={{ rubro: shop.rubro }} className={`${btnPrimary} mt-5`}>
        Suscribirme a {rubroName(shop.rubro)}
      </Link>
    </div>
  )
}

function PlaceOpen({ shop }: { shop: Shop }) {
  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <div className="rounded-card border border-line bg-cream p-6">
        <p className="text-sm text-stone">Dirección</p>
        <p className="mt-1 text-lg">{shop.address}</p>
        <p className="text-stone">{shop.comuna}, Santiago</p>
        <p className="mt-4 text-sm text-stone">Horario</p>
        <p>{shop.hours}</p>
        <p className="mt-4 text-sm text-stone">Teléfono</p>
        <p className="tabular-nums">{shop.phone}</p>
        {!shop.owned ? (
          <p className="mt-1 text-xs text-stone">Número de ejemplo, no es una línea real.</p>
        ) : null}
        <a href={mapsUrl(shop)} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-5`}>
          Cómo llegar
        </a>
      </div>
      {shop.lat != null && shop.lng != null ? (
        <iframe
          title={`Mapa de ${shop.name}`}
          src={osmEmbed(shop.lat, shop.lng)}
          className="h-72 w-full rounded-card border border-line bg-cream"
          loading="lazy"
        />
      ) : (
        <div className="flex min-h-48 items-center rounded-card border border-line bg-cream p-6 text-stone">
          El mapa usa la dirección que escribiste. Ábrelo con «Cómo llegar».
        </div>
      )}
    </div>
  )
}
