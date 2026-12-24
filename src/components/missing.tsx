import { Link } from "@tanstack/react-router"
import { btnPrimary } from "@/components/ui"

export function Missing({ title, body }: { title: string; body: string }) {
  return (
    <div className="py-16">
      <h1 className="font-display text-4xl">{title}</h1>
      <p className="mt-3 max-w-md text-stone">{body}</p>
      <Link to="/" className={`${btnPrimary} mt-6`}>
        Volver a explorar
      </Link>
    </div>
  )
}
