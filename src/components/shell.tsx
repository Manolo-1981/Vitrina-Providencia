import { useEffect, type ReactNode } from "react"
import { Link, useRouterState } from "@tanstack/react-router"
import { BadgeCheck, Heart, House, LayoutGrid } from "lucide-react"
import { Toaster } from "sonner"
import { btnPrimary } from "@/components/ui"
import { useClub } from "@/lib/club"

const NAV = [
  { to: "/", label: "Inicio", icon: House, match: (path: string) => path === "/" },
  {
    to: "/rubros",
    label: "Rubros",
    icon: LayoutGrid,
    match: (path: string) => path === "/rubros" || path.startsWith("/rubro/"),
  },
  {
    to: "/guardados",
    label: "Guardados",
    icon: Heart,
    match: (path: string) => path === "/guardados",
  },
  {
    to: "/suscripcion",
    label: "Club",
    icon: BadgeCheck,
    match: (path: string) => path === "/suscripcion",
  },
] as const

export function Shell({ children }: { children: ReactNode }) {
  const openCount = useClub((state) => state.member?.subs.length ?? 0)
  const path = useRouterState({ select: (state) => state.location.pathname })

  useEffect(() => {
    void useClub.persist.rehydrate()
  }, [])

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 md:px-6">
          <Link to="/" className="flex min-h-11 min-w-0 items-baseline gap-1.5">
            <span className="font-display text-xl italic leading-none sm:text-2xl">Vitrina</span>
            <span className="text-xs font-medium leading-none sm:text-sm">Providencia</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/publicar" className="hidden min-h-11 items-center px-3 text-sm sm:inline-flex">
              Publicar local
            </Link>
            <Link to="/suscripcion" search={{ rubro: "" }} className={btnPrimary}>
              {openCount > 0 ? "Mis rubros" : "Suscribirme"}
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 pb-24 md:px-6 md:pb-16">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream md:hidden">
        <ul className="mx-auto grid max-w-5xl grid-cols-4">
          {NAV.map((item) => {
            const on = item.match(path)
            const Icon = item.icon
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`flex min-h-16 flex-col items-center justify-center gap-1 text-xs ${on ? "text-clay-ink" : "text-stone"}`}
                  aria-current={on ? "page" : undefined}
                >
                  <Icon className="size-5" aria-hidden />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "var(--color-cream)",
            color: "var(--color-ink)",
            border: "1px solid var(--color-line)",
          },
        }}
      />
    </div>
  )
}
