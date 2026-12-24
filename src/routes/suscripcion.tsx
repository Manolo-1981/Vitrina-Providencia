import { useEffect, useState, type FormEvent } from "react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { Check } from "lucide-react"
import { toast } from "sonner"
import { btnGhost, btnPrimary, fieldClass } from "@/components/ui"
import { clp, PLANS, RUBROS, rubroName, type PlanId } from "@/data/catalog"
import { useClub } from "@/lib/club"

export const Route = createFileRoute("/suscripcion")({
  validateSearch: (search: Record<string, unknown>) => ({
    rubro: typeof search.rubro === "string" ? search.rubro : "",
  }),
  head: () => ({ meta: [{ title: "Suscripción por rubro — Vitrina Providencia" }] }),
  component: SuscripcionPage,
})

const PERKS = [
  "Servicios y productos de ese rubro, con precio",
  "Dirección del local",
  "Horario de atención",
  "Teléfono",
  "Mapa y cómo llegar",
]

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("es-CL", { dateStyle: "long" }).format(new Date(iso))
}

function renewal(iso: string, plan: PlanId) {
  const date = new Date(iso)
  date.setMonth(date.getMonth() + (plan === "mensual" ? 1 : 3))
  return formatDate(date.toISOString())
}

function SuscripcionPage() {
  const { rubro } = Route.useSearch()
  const navigate = useNavigate()
  const member = useClub((state) => state.member)
  const subscribe = useClub((state) => state.subscribe)
  const cancelRubro = useClub((state) => state.cancelRubro)
  const active = new Set(member?.subs.map((sub) => sub.rubro) ?? [])
  const [plan, setPlan] = useState<PlanId>("mensual")
  const [picked, setPicked] = useState<string[]>(() =>
    rubro && RUBROS.some((item) => item.slug === rubro) ? [rubro] : [],
  )
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [drop, setDrop] = useState<string | null>(null)
  const chosen = PLANS.find((item) => item.id === plan) ?? PLANS[0]
  const total = chosen.price * picked.length

  useEffect(() => {
    if (!member) return
    const owned = new Set(member.subs.map((sub) => sub.rubro))
    setPicked((rows) => rows.filter((slug) => !owned.has(slug)))
    setName((value) => value || member.name)
    setEmail((value) => value || member.email)
  }, [member])

  function toggle(slug: string) {
    if (active.has(slug)) return
    setPicked((rows) => (rows.includes(slug) ? rows.filter((item) => item !== slug) : [...rows, slug]))
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (picked.length === 0) {
      setError("Elige al menos un rubro.")
      return
    }
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    if (cleanName.length < 2) {
      setError("Escribe tu nombre.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("El correo no parece válido.")
      return
    }
    subscribe({
      name: cleanName.slice(0, 60),
      email: cleanEmail.slice(0, 80),
      plan,
      rubros: picked,
    })
    const names = picked.map((slug) => rubroName(slug)).join(", ")
    toast.success(`Suscripción activa: ${names}.`)
    setPicked([])
    setError(null)
    if (picked.length === 1) {
      void navigate({ to: "/rubro/$slug", params: { slug: picked[0] } })
    }
  }

  return (
    <div className="py-8">
      <p className="text-xs font-medium uppercase tracking-widest text-clay-ink">Vitrina Providencia</p>
      <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">Una suscripción por rubro.</h1>
      <p className="mt-3 max-w-xl text-stone">
        Cada rubro se paga solo. Esa suscripción abre los servicios de sus locales: precio, horario,
        teléfono y cómo llegar. Las fotos se miran gratis.
      </p>

      {member && member.subs.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-display text-2xl">Rubros activos</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {member.subs.map((sub) => {
              const item = PLANS.find((planItem) => planItem.id === sub.plan) ?? PLANS[0]
              return (
                <li key={sub.rubro} className="rounded-card border border-line bg-cream p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-2xl">{rubroName(sub.rubro)}</p>
                      <p className="mt-1 text-sm text-stone">
                        {item.name} · <span className="tabular-nums">{clp(item.price)}</span> {item.cadence}
                      </p>
                      <p className="mt-1 text-sm text-stone">Renueva el {renewal(sub.since, sub.plan)}</p>
                    </div>
                    {drop === sub.rubro ? (
                      <button
                        type="button"
                        className={btnPrimary}
                        onClick={() => {
                          cancelRubro(sub.rubro)
                          setDrop(null)
                          toast(`Se canceló ${rubroName(sub.rubro)}.`)
                        }}
                      >
                        Confirmar
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="min-h-11 shrink-0 text-sm text-clay-ink"
                        onClick={() => setDrop(sub.rubro)}
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      ) : null}

      <h2 className="mt-10 font-display text-2xl">Elige rubros</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {RUBROS.map((item) => {
          const on = picked.includes(item.slug)
          const owned = active.has(item.slug)
          return (
            <li key={item.slug}>
              <button
                type="button"
                aria-pressed={on || owned}
                disabled={owned}
                onClick={() => toggle(item.slug)}
                className={`flex min-h-20 w-full items-start justify-between gap-3 rounded-card border p-4 text-left ${
                  on || owned ? "border-clay bg-cream" : "border-line bg-cream"
                }`}
              >
                <span>
                  <span className="block font-medium">{item.name}</span>
                  <span className="mt-1 block text-sm text-stone">{item.line}</span>
                </span>
                <span className="shrink-0 text-sm text-stone">{owned ? "Activo" : on ? "Elegido" : "Sumar"}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {PLANS.map((item) => {
          const on = item.id === plan
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => setPlan(item.id)}
              className={`rounded-card border p-5 text-left ${on ? "border-clay bg-cream" : "border-line bg-cream"}`}
            >
              <span className="text-sm text-stone">{item.name}, por rubro</span>
              <span className="mt-2 block font-display text-3xl tabular-nums">{clp(item.price)}</span>
              <span className="mt-1 block text-sm text-stone">{item.cadence}</span>
              <span className="mt-3 block text-sm">{item.note}</span>
            </button>
          )
        })}
      </div>

      <ul className="mt-8 grid gap-2 sm:grid-cols-2">
        {PERKS.map((perk) => (
          <li key={perk} className="flex items-center gap-2 text-sm">
            <Check className="size-4 shrink-0 text-clay" aria-hidden />
            {perk}
          </li>
        ))}
      </ul>

      <form onSubmit={onSubmit} className="mt-8 max-w-xl" noValidate>
        <label className="block">
          <span className="text-sm font-medium">Nombre</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            className={`${fieldClass} mt-2`}
          />
        </label>
        <label className="mt-4 block">
          <span className="text-sm font-medium">Correo</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            inputMode="email"
            className={`${fieldClass} mt-2`}
          />
        </label>
        {error ? (
          <p className="mt-3 text-sm text-clay-ink" role="alert">
            {error}
          </p>
        ) : null}
        <button type="submit" className={`${btnPrimary} mt-5 w-full sm:w-auto`} disabled={picked.length === 0}>
          {picked.length === 0
            ? "Elige un rubro"
            : `Activar ${picked.length === 1 ? "1 rubro" : `${picked.length} rubros`} · ${clp(total)}`}
        </button>
        <button type="button" className={`${btnGhost} mt-3 sm:ml-3`} onClick={() => setPicked([])}>
          Limpiar elección
        </button>
        <p className="mt-3 max-w-md text-sm text-stone">
          El monto es la suma de los rubros elegidos. Esto queda en este aparato para la demo: no se
          cobra dinero real.
        </p>
      </form>
    </div>
  )
}
