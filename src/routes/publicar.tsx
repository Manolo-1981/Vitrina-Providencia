import { useState, type FormEvent } from "react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { toast } from "sonner"
import { btnGhost, btnPrimary, fieldClass } from "@/components/ui"
import { COMUNAS, RUBROS, SEED_SHOPS, slugify, type Product, type Shop } from "@/data/catalog"
import { useClub } from "@/lib/club"
import { fileToDataUrl } from "@/lib/images"

export const Route = createFileRoute("/publicar")({
  head: () => ({ meta: [{ title: "Publicar local — Vitrina Providencia" }] }),
  component: PublicarPage,
})

type DraftProduct = {
  key: string
  name: string
  detail: string
  price: string
  image?: string
}

function emptyProduct(): DraftProduct {
  return { key: Math.random().toString(36).slice(2, 8), name: "", detail: "", price: "" }
}

function PublicarPage() {
  const navigate = useNavigate()
  const addListing = useClub((state) => state.addListing)
  const [name, setName] = useState("")
  const [rubro, setRubro] = useState(RUBROS[0].slug)
  const [comuna, setComuna] = useState("Providencia")
  const [barrio, setBarrio] = useState("")
  const [address, setAddress] = useState("")
  const [hours, setHours] = useState("")
  const [phone, setPhone] = useState("")
  const [about, setAbout] = useState("")
  const [cover, setCover] = useState<string | null>(null)
  const [products, setProducts] = useState<DraftProduct[]>([emptyProduct()])
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function pick(file: File | undefined, onOk: (url: string) => void) {
    if (!file) return
    setBusy(true)
    try {
      onOk(await fileToDataUrl(file))
      setError(null)
    } catch {
      setError("No pude leer esa foto. Prueba con JPG o PNG.")
    } finally {
      setBusy(false)
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (name.trim().length < 2) {
      setError("Ponle nombre al local.")
      return
    }
    if (!cover) {
      setError("Falta la fotografía del local.")
      return
    }
    if (address.trim().length < 4 || comuna.trim().length < 2) {
      setError("Escribe la dirección y la comuna.")
      return
    }
    if (about.trim().length < 12) {
      setError("Cuenta en una frase qué ofrecen.")
      return
    }

    const ready: Product[] = []
    for (const product of products) {
      const started =
        product.name.trim() || product.detail.trim() || product.price.trim() || product.image
      if (!started) continue
      const price = Number(product.price.replace(/\D/g, ""))
      if (product.name.trim().length < 2 || !Number.isFinite(price) || price <= 0) {
        setError("Cada producto necesita nombre y precio.")
        return
      }
      ready.push({
        id: product.key,
        name: product.name.trim().slice(0, 60),
        detail: product.detail.trim().slice(0, 140),
        price,
        image: product.image,
      })
    }

    const listings = useClub.getState().listings
    if (listings.length >= 6) {
      setError("Puedes publicar hasta 6 locales en este aparato.")
      return
    }

    const taken = new Set([...listings.map((shop) => shop.slug), ...SEED_SHOPS.map((shop) => shop.slug)])
    let slug = slugify(name) || "local"
    if (taken.has(slug)) {
      let n = 2
      while (taken.has(`${slug}-${n}`)) n += 1
      slug = `${slug}-${n}`
    }

    const shop: Shop = {
      slug,
      name: name.trim().slice(0, 60),
      rubro,
      comuna: comuna.trim(),
      barrio: barrio.trim() || comuna.trim(),
      address: address.trim(),
      hours: hours.trim() || "Horario por confirmar",
      phone: phone.trim() || "Sin teléfono",
      about: about.trim().slice(0, 400),
      cover,
      products: ready,
      owned: true,
    }

    try {
      addListing(shop)
    } catch {
      setError("La foto es muy pesada para este aparato. Prueba con una más liviana.")
      return
    }

    toast.success("Local publicado en este aparato.")
    void navigate({ to: "/local/$slug", params: { slug } })
  }

  function updateProduct(index: number, patch: Partial<DraftProduct>) {
    setProducts((rows) => rows.map((row, i) => (i === index ? { ...row, ...patch } : row)))
  }

  return (
    <div className="py-8">
      <p className="text-xs font-medium uppercase tracking-widest text-clay-ink">Para empresas</p>
      <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">Publica tu local</h1>
      <p className="mt-3 max-w-xl text-stone">
        Muestra el lugar y lo que vendes, con fotografías. En esta demo la ficha queda en este
        aparato, dentro de su rubro.
      </p>

      <form onSubmit={onSubmit} className="mt-8 max-w-xl" noValidate>
        <label className="block">
          <span className="text-sm font-medium">Nombre del local</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className={`${fieldClass} mt-2`} />
        </label>

        <label className="mt-4 block">
          <span className="text-sm font-medium">Rubro</span>
          <select
            value={rubro}
            onChange={(e) => setRubro(e.target.value)}
            className={`${fieldClass} mt-2`}
          >
            {RUBROS.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium">Comuna</span>
            <input
              value={comuna}
              onChange={(e) => setComuna(e.target.value)}
              list="comunas"
              className={`${fieldClass} mt-2`}
            />
            <datalist id="comunas">
              {COMUNAS.map((item) => (
                <option key={item} value={item} />
              ))}
            </datalist>
          </label>
          <label className="block">
            <span className="text-sm font-medium">Barrio</span>
            <input
              value={barrio}
              onChange={(e) => setBarrio(e.target.value)}
              className={`${fieldClass} mt-2`}
            />
          </label>
        </div>

        <label className="mt-4 block">
          <span className="text-sm font-medium">Dirección</span>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className={`${fieldClass} mt-2`}
            placeholder="Calle y número"
          />
        </label>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium">Horario</span>
            <input
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className={`${fieldClass} mt-2`}
              placeholder="Lunes a sábado, 10:00 a 19:00"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Teléfono</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`${fieldClass} mt-2`}
              inputMode="tel"
            />
          </label>
        </div>

        <label className="mt-4 block">
          <span className="text-sm font-medium">Qué ofrecen</span>
          <textarea
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            rows={4}
            className={`${fieldClass} mt-2`}
          />
        </label>

        <PhotoSlot
          label="Fotografía del local"
          value={cover ?? undefined}
          onFile={(file) => void pick(file, setCover)}
        />

        <div className="mt-8">
          <h2 className="font-display text-2xl">Productos</h2>
          <p className="mt-1 text-sm text-stone">Nombre, precio y una foto si la tienes.</p>
          <ul className="mt-4 flex flex-col gap-4">
            {products.map((product, index) => (
              <li key={product.key} className="rounded-card border border-line bg-cream p-4">
                <div className="grid gap-3">
                  <input
                    value={product.name}
                    onChange={(e) => updateProduct(index, { name: e.target.value })}
                    placeholder="Nombre"
                    aria-label={`Nombre del producto ${index + 1}`}
                    className={fieldClass}
                  />
                  <input
                    value={product.detail}
                    onChange={(e) => updateProduct(index, { detail: e.target.value })}
                    placeholder="Detalle corto"
                    aria-label={`Detalle del producto ${index + 1}`}
                    className={fieldClass}
                  />
                  <input
                    value={product.price}
                    onChange={(e) => updateProduct(index, { price: e.target.value })}
                    placeholder="Precio en pesos"
                    inputMode="numeric"
                    aria-label={`Precio del producto ${index + 1}`}
                    className={fieldClass}
                  />
                  <PhotoSlot
                    label="Foto del producto"
                    value={product.image}
                    onFile={(file) =>
                      void pick(file, (url) => updateProduct(index, { image: url }))
                    }
                  />
                  {products.length > 1 ? (
                    <button
                      type="button"
                      className="min-h-11 self-start text-sm text-clay-ink"
                      onClick={() => setProducts((rows) => rows.filter((_, i) => i !== index))}
                    >
                      Quitar producto
                    </button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          {products.length < 4 ? (
            <button
              type="button"
              className={`${btnGhost} mt-4`}
              onClick={() => setProducts((rows) => [...rows, emptyProduct()])}
            >
              Agregar producto
            </button>
          ) : null}
        </div>

        {error ? (
          <p className="mt-4 text-sm text-clay-ink" role="alert">
            {error}
          </p>
        ) : null}

        <button type="submit" className={`${btnPrimary} mt-6`} disabled={busy}>
          {busy ? "Leyendo la foto…" : "Publicar en la vitrina"}
        </button>
      </form>
    </div>
  )
}

function PhotoSlot({
  label,
  value,
  onFile,
}: {
  label: string
  value?: string
  onFile: (file: File | undefined) => void
}) {
  return (
    <label className="mt-4 block">
      <span className="text-sm font-medium">{label}</span>
      <span className="mt-2 flex cursor-pointer flex-col overflow-hidden rounded-card border border-dashed border-line bg-cream">
        {value ? (
          <img src={value} alt="" className="aspect-photo w-full object-cover" />
        ) : (
          <span className="px-4 py-8 text-center text-sm text-stone">Elegir fotografía</span>
        )}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ""
            onFile(file)
          }}
        />
      </span>
      {value ? <span className="mt-2 block text-xs text-stone">Toca para cambiar la foto.</span> : null}
    </label>
  )
}
