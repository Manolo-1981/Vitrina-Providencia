import { useMemo } from "react"
import { create } from "zustand"
import { persist } from "zustand/middleware"
import { SEED_SHOPS, type PlanId, type Shop } from "@/data/catalog"

export type RubroSub = {
  rubro: string
  plan: PlanId
  since: string
}

export type Member = {
  name: string
  email: string
  subs: RubroSub[]
}

type ClubState = {
  member: Member | null
  saved: string[]
  listings: Shop[]
  subscribe: (input: { name: string; email: string; plan: PlanId; rubros: string[] }) => void
  cancelRubro: (rubro: string) => void
  toggleSaved: (slug: string) => void
  addListing: (shop: Shop) => void
  removeListing: (slug: string) => void
}

export const useClub = create<ClubState>()(
  persist(
    (set) => ({
      member: null,
      saved: [],
      listings: [],
      subscribe: (input) =>
        set((state) => {
          const now = new Date().toISOString()
          const kept = (state.member?.subs ?? []).filter((sub) => !input.rubros.includes(sub.rubro))
          const added = input.rubros.map((rubro) => ({
            rubro,
            plan: input.plan,
            since: now,
          }))
          return {
            member: {
              name: input.name,
              email: input.email,
              subs: [...kept, ...added],
            },
          }
        }),
      cancelRubro: (rubro) =>
        set((state) => {
          if (!state.member) return state
          const subs = state.member.subs.filter((sub) => sub.rubro !== rubro)
          return { member: subs.length > 0 ? { ...state.member, subs } : null }
        }),
      toggleSaved: (slug) =>
        set((state) => ({
          saved: state.saved.includes(slug)
            ? state.saved.filter((item) => item !== slug)
            : [...state.saved, slug],
        })),
      addListing: (shop) =>
        set((state) => ({
          listings: [shop, ...state.listings].slice(0, 6),
        })),
      removeListing: (slug) =>
        set((state) => ({
          listings: state.listings.filter((shop) => shop.slug !== slug),
          saved: state.saved.filter((item) => item !== slug),
        })),
    }),
    { name: "vitrina-providencia", skipHydration: true },
  ),
)

export function useRubroOpen(rubro: string) {
  return useClub((state) => state.member?.subs.some((sub) => sub.rubro === rubro) ?? false)
}

export function useShops() {
  const listings = useClub((state) => state.listings)
  return useMemo(() => [...listings, ...SEED_SHOPS], [listings])
}
