export type Product = {
  id: string
  name: string
  detail: string
  price: number
  image?: string
}

export type Shop = {
  slug: string
  name: string
  rubro: string
  comuna: string
  barrio: string
  address: string
  hours: string
  phone: string
  about: string
  cover: string
  products: Product[]
  lat?: number
  lng?: number
  owned?: boolean
}

export type Rubro = {
  slug: string
  name: string
  line: string
}

export const RUBROS: Rubro[] = [
  { slug: "cafe", name: "Café y horno", line: "Tueste, barra y pastelería del día." },
  { slug: "moda", name: "Moda", line: "Telas, corte y series cortas." },
  { slug: "casa", name: "Casa y cerámica", line: "Objetos hechos en el taller." },
  { slug: "belleza", name: "Belleza", line: "Corte, piel y cuidado." },
  { slug: "despensa", name: "Despensa", line: "Verdura, miel y abarrotes." },
  { slug: "oficio", name: "Oficio técnico", line: "Reparación y accesorios." },
]

export const PLANS = [
  {
    id: "mensual" as const,
    name: "Mensual",
    price: 5990,
    cadence: "cada mes",
    note: "Por cada rubro. Cancelas ese rubro cuando quieras.",
  },
  {
    id: "trimestral" as const,
    name: "Tres meses",
    price: 14970,
    cadence: "cada tres meses",
    note: "Por rubro. Sale a $4.990 al mes. Ahorras $3.000.",
  },
]

export type PlanId = (typeof PLANS)[number]["id"]

export const SEED_SHOPS: Shop[] = [
  {
    slug: "taller-del-grano",
    name: "Taller del Grano",
    rubro: "cafe",
    comuna: "Providencia",
    barrio: "Condell",
    address: "Av. Condell 1248",
    hours: "Lunes a sábado, 8:00 a 19:00",
    phone: "+56 9 5555 0101",
    about:
      "Café de especialidad y horno chico. El tueste de la semana se muele en la barra, y la torta de nuez sale cuando todavía está tibia.",
    cover: "/media/grano-lugar.jpg",
    lat: -33.4369,
    lng: -70.6178,
    products: [
      {
        id: "grano-espresso",
        name: "Espresso doble",
        detail: "Cuarenta mililitros, tueste medio de la semana.",
        price: 2400,
        image: "/media/grano-espresso.jpg",
      },
      {
        id: "grano-torta",
        name: "Torta de nuez",
        detail: "Porción del día, crema y nuez tostada.",
        price: 4800,
        image: "/media/grano-torta.jpg",
      },
    ],
  },
  {
    slug: "casa-lino",
    name: "Casa Lino",
    rubro: "moda",
    comuna: "Santiago",
    barrio: "Lastarria",
    address: "José Victorino Lastarria 90",
    hours: "Martes a sábado, 11:00 a 20:00",
    phone: "+56 9 5555 0102",
    about:
      "Ropa de lino y algodón en series cortas. Pocas prendas, mucha tela, y un probador con luz de ventana.",
    cover: "/media/lino-lugar.jpg",
    lat: -33.4375,
    lng: -70.6402,
    products: [
      {
        id: "lino-camisa",
        name: "Camisa de lino",
        detail: "Color arena, cuello abierto, corte holgado.",
        price: 42900,
        image: "/media/lino-camisa.jpg",
      },
      {
        id: "lino-bolso",
        name: "Bolso de lona",
        detail: "Lona cruda, asas largas, sin herrajes.",
        price: 29900,
        image: "/media/lino-bolso.jpg",
      },
    ],
  },
  {
    slug: "umbral",
    name: "Umbral",
    rubro: "casa",
    comuna: "Ñuñoa",
    barrio: "Barrio Italia",
    address: "Av. Italia 1462",
    hours: "Miércoles a domingo, 12:00 a 19:30",
    phone: "+56 9 5555 0103",
    about:
      "Cerámica esmaltada y lámparas hechas en el taller del fondo. Cada pieza sale numerada, en tandas chicas.",
    cover: "/media/umbral-lugar.jpg",
    lat: -33.4486,
    lng: -70.6264,
    products: [
      {
        id: "umbral-bowl",
        name: "Bowl esmaltado",
        detail: "Verde musgo, para la mesa de todos los días.",
        price: 18500,
        image: "/media/umbral-bowl.jpg",
      },
      {
        id: "umbral-lampara",
        name: "Lámpara de mesa",
        detail: "Pantalla de papel y base torneada.",
        price: 54000,
        image: "/media/umbral-lampara.jpg",
      },
    ],
  },
  {
    slug: "atelier-bruma",
    name: "Atelier Bruma",
    rubro: "belleza",
    comuna: "Ñuñoa",
    barrio: "Irarrázaval",
    address: "Irarrázaval 2340",
    hours: "Martes a sábado, 10:00 a 19:00",
    phone: "+56 9 5555 0104",
    about:
      "Peluquería y cuidado sin apuro. Corte, un aceite que preparan ahí mismo y un ritual facial de cincuenta minutos.",
    cover: "/media/bruma-lugar.jpg",
    lat: -33.4548,
    lng: -70.5975,
    products: [
      {
        id: "bruma-corte",
        name: "Corte y brushing",
        detail: "Incluye lavado. Se agenda con un día de anticipación.",
        price: 28000,
      },
      {
        id: "bruma-aceite",
        name: "Aceite capilar",
        detail: "Treinta mililitros, romero y argán.",
        price: 16900,
        image: "/media/bruma-aceite.jpg",
      },
      {
        id: "bruma-ritual",
        name: "Ritual facial",
        detail: "Cincuenta minutos, con toalla caliente.",
        price: 35000,
        image: "/media/bruma-ritual.jpg",
      },
    ],
  },
  {
    slug: "la-esquina-verde",
    name: "La Esquina Verde",
    rubro: "despensa",
    comuna: "Recoleta",
    barrio: "Bellavista",
    address: "Dardignac 78",
    hours: "Lunes a sábado, 9:00 a 18:30",
    phone: "+56 9 5555 0105",
    about:
      "Verdura de la mañana, miel de ulmo y una despensa corta. Lo que cabe en una esquina, sin pasillos de más.",
    cover: "/media/esquina-lugar.jpg",
    lat: -33.4326,
    lng: -70.6348,
    products: [
      {
        id: "esquina-canasta",
        name: "Canasta de la semana",
        detail: "Verdura de estación para dos personas.",
        price: 12990,
        image: "/media/esquina-canasta.jpg",
      },
      {
        id: "esquina-miel",
        name: "Miel de ulmo",
        detail: "Frasco de 400 g, cosecha del sur.",
        price: 7500,
        image: "/media/esquina-miel.jpg",
      },
      {
        id: "esquina-hierbas",
        name: "Atado de hierbas",
        detail: "Menta, cilantro o albahaca, según el día.",
        price: 2200,
      },
    ],
  },
  {
    slug: "oficio",
    name: "Oficio",
    rubro: "oficio",
    comuna: "Santiago",
    barrio: "Centro",
    address: "Santo Domingo 918",
    hours: "Lunes a viernes, 10:00 a 19:00",
    phone: "+56 9 5555 0106",
    about:
      "Taller de reparación y fundas de cuero hechas en el mismo banco. Pantallas, diagnósticos y un café mientras esperas.",
    cover: "/media/oficio-lugar.jpg",
    lat: -33.4362,
    lng: -70.6515,
    products: [
      {
        id: "oficio-pantalla",
        name: "Cambio de pantalla",
        detail: "Desde este valor, según el modelo. Incluye prueba.",
        price: 39900,
        image: "/media/oficio-banco.jpg",
      },
      {
        id: "oficio-funda",
        name: "Funda de cuero",
        detail: "A medida, cuero natural, sin herrajes.",
        price: 14900,
        image: "/media/oficio-funda.jpg",
      },
    ],
  },
]

export function rubroBySlug(slug: string) {
  return RUBROS.find((rubro) => rubro.slug === slug)
}

export function rubroName(slug: string) {
  return rubroBySlug(slug)?.name ?? "Rubro"
}

export function clp(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value)
}

export function fromPrice(shop: Shop) {
  if (shop.products.length === 0) return null
  return Math.min(...shop.products.map((product) => product.price))
}

export function filterShops(shops: Shop[], query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return shops
  return shops.filter((shop) => {
    const hay = [
      shop.name,
      shop.about,
      shop.comuna,
      shop.barrio,
      shop.address,
      rubroName(shop.rubro),
      ...shop.products.flatMap((product) => [product.name, product.detail]),
    ]
      .join(" ")
      .toLowerCase()
    return hay.includes(q)
  })
}

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48)
}

export function mapsUrl(shop: Shop) {
  const query =
    shop.lat != null && shop.lng != null
      ? `${shop.lat},${shop.lng}`
      : `${shop.address}, ${shop.comuna}, Santiago, Chile`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export function osmEmbed(lat: number, lng: number) {
  const bbox = [lng - 0.008, lat - 0.005, lng + 0.008, lat + 0.005]
    .map((n) => n.toFixed(5))
    .join("%2C")
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`
}

export const COMUNAS = [
  "Providencia",
  "Ñuñoa",
  "Santiago",
  "Recoleta",
  "Las Condes",
  "Vitacura",
  "La Florida",
  "Maipú",
  "Independencia",
  "Estación Central",
  "La Reina",
  "Macul",
]
