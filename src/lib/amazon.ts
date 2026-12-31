export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonLinkSpec {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
}

export interface FeaturedAmazonProduct extends AmazonLinkSpec {
  id: string;
  badge: string;
  name: string;
  subtitle: string;
  bestFor: string;
  fabric: string;
  pocketDepth: string;
  cluster: string;
  articleSlug?: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - Spain & Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Latin America (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(spec: AmazonLinkSpec, region: AmazonStoreRegion): string {
  if (region === "ES") {
    if (spec.asinES) {
      return `https://www.amazon.es/dp/${spec.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(spec.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (spec.asinUS) {
    return `https://www.amazon.com/dp/${spec.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(spec.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const saved = window.localStorage.getItem("qsc_amazon_region");
    if (saved === "ES" || saved === "US") return saved;

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export function setUserAmazonRegion(region: AmazonStoreRegion) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("qsc_amazon_region", region);
    window.dispatchEvent(new CustomEvent("qsc-region-change", { detail: region }));
  } catch {
    // ignore storage errors
  }
}

export const HOME_LIVE_SHOWCASE: FeaturedAmazonProduct[] = [
  {
    id: "algodon-percal-300",
    badge: "🧵 Algodón Percal Fresco",
    name: "California Design Den Percal Orgánico 300 Hilos",
    subtitle: "Tejido mate crujiente 100% algodón orgánico peinado, ultra transpirable para todo el año.",
    bestFor: "Quienes prefieren tacto fresco tipo hotel boutique sin brillo",
    fabric: "100% Algodón Percal 300 TC",
    pocketDepth: "Hasta 40 cm",
    cluster: "sabanas-algodon-hilos",
    articleSlug: "california-design-den-percal-organico-300-hilos",
    queryES: "California Design Den sabanas algodon percal 300 hilos",
    queryUS: "California Design Den organic percale cotton sheets 300 thread count",
  },
  {
    id: "saten-egipcio-600",
    badge: "✨ Satén Algodón Egipcio",
    name: "California Design Den Satén 600 Hilos 100% Algodón",
    subtitle: "Fibra larga peinada de caída sedosa, alta densidad sin perder transpirabilidad real.",
    bestFor: "Máxima suavidad envolvente y acabado lujoso de hotel 5 estrellas",
    fabric: "100% Algodón Satén 600 TC",
    pocketDepth: "Hasta 40 cm",
    cluster: "sabanas-algodon-hilos",
    articleSlug: "california-design-den-saten-600-hilos",
    queryES: "California Design Den sabanas saten 600 hilos algodon",
    queryUS: "California Design Den 600 thread count cotton sateen sheets",
  },
  {
    id: "bambu-tencel-cooling",
    badge: "🌿 Bambú & Tencel Frío",
    name: "Bedsure Juego de Sábanas 100% Viscosa de Bambú",
    subtitle: "Efecto frío inmediato al tacto, alta evacuación de humedad y certificado OEKO-TEX.",
    bestFor: "Verano intenso y personas con sudoración nocturna",
    fabric: "100% Viscosa de Bambú",
    pocketDepth: "Hasta 40 cm",
    cluster: "sabanas-bambu-lino-seda",
    articleSlug: "bedsure-sabanas-100-viscosa-bambu-cooling",
    queryES: "Bedsure sabanas 100 bambu refrescantes",
    queryUS: "Bedsure 100 bamboo sheets cooling deep pocket",
  },
  {
    id: "bajera-bolsillo-profundo",
    badge: "📐 Bajera Profunda 40 cm",
    name: "CGK Unlimited Sábana Bajera Bolsillo Profundo",
    subtitle: "Elástico perimetral reforzado para colchones altos de 32 a 45 cm o con topper viscoelástico.",
    bestFor: "Colchones gruesos donde las bajeras estándar se sueltan de noche",
    fabric: "Bolsillo Extra Profundo Elástico 360°",
    pocketDepth: "35 a 45 cm",
    cluster: "medidas-cuidado-accesorios-cama",
    articleSlug: "cgk-unlimited-sabanas-bolsillo-profundo",
    queryES: "CGK Unlimited sabana bajera bolsillo profundo 40 cm",
    queryUS: "CGK Unlimited extra deep pocket fitted sheet 18 to 24 inch",
  },
];

export const FEATURED_AMAZON_CATALOG: FeaturedAmazonProduct[] = [
  {
    id: "california-design-den-400",
    badge: "🏆 Mejor Algodón 400 Hilos",
    name: "California Design Den Satén 400 Hilos 100% Algodón",
    subtitle: "Algodón de fibra larga peinado con tacto sedoso tipo hotel y bolsillos profundos.",
    bestFor: "Quienes buscan algodón real transpirable sin pagar lujo excesivo",
    fabric: "100% Algodón Satén 400 TC",
    pocketDepth: "Hasta 40 cm",
    cluster: "sabanas-algodon-hilos",
    articleSlug: "california-design-den-saten-400-hilos",
    queryES: "California Design Den sabanas 400 hilos algodon",
    queryUS: "California Design Den 400 thread count 100 cotton sheets",
  },
  {
    id: "bedsure-bambu-cooling",
    badge: "🌿 Top Frescura Calurosos",
    name: "Bedsure Juego de Sábanas 100% Viscosa de Bambú",
    subtitle: "Efecto frío inmediato al tacto, alta evacuación de humedad y certificado OEKO-TEX.",
    bestFor: "Verano intenso y personas con sudoración nocturna",
    fabric: "100% Viscosa de Bambú",
    pocketDepth: "Hasta 40 cm",
    cluster: "sabanas-bambu-lino-seda",
    articleSlug: "sabanas-bambu-100-viscosa-lyocell",
    queryES: "Bedsure sabanas bambu refrescantes",
    queryUS: "Bedsure 100 bamboo sheets cooling deep pocket",
  },
  {
    id: "pikolin-home-protector-tencel",
    badge: "🛡️ Protector Silencioso #1",
    name: "Pikolin Home Protector Impermeable Tencel Hipertranspirable",
    subtitle: "Membrana PU impermeable cero ruido combinada con fibra natural de eucalipto Tencel.",
    bestFor: "Proteger colchones viscoelásticos o de muelles sin dar calor",
    fabric: "100% Lyocell Tencel + Membrana PU",
    pocketDepth: "Hasta 32 cm",
    cluster: "protectores-toppers-colchon",
    articleSlug: "mejores-protectores-colchon-impermeables-transpirables",
    queryES: "Pikolin Home protector colchon impermeable Tencel",
    queryUS: "SafeRest waterproof cotton terry mattress protector",
  },
  {
    id: "coop-home-goods-original",
    badge: "☁️ Almohada Ajustable #1",
    name: "Coop Home Goods Original Adjustable Loft Pillow",
    subtitle: "Relleno de espuma viscoelástica triturada personalizable al milímetro según tu postura.",
    bestFor: "Dormir de lado o boca arriba ajustando la altura cervical",
    fabric: "Funda Lulltra de Bambú + Viscoelástica CertiPUR-US",
    pocketDepth: "Altura regulable",
    cluster: "almohadas-fundas-descanso",
    articleSlug: "coop-home-goods-original-almohada-ajustable",
    queryES: "Coop Home Goods almohada viscoelastica ajustable",
    queryUS: "Coop Home Goods Original Adjustable Pillow",
  },
  {
    id: "pikolin-home-nordico-300",
    badge: "🛌 Nórdico Superventas",
    name: "Pikolin Home Edredón Nórdico Fibra Ecolofil 300 g/m²",
    subtitle: "Tacto plumón hipoalergénico, lavable en lavadora y reparto térmico homogéneo.",
    bestFor: "Otoño-invierno en dormitorios de 14 °C a 19 °C",
    fabric: "Fibra hueca siliconada Ecolofil 300 g/m²",
    pocketDepth: "Tallas 90 a 200 cm",
    cluster: "edredones-fundas-nordicas-mantas",
    articleSlug: "pikolin-home-edredon-nordico-ecolofil-300g",
    queryES: "Pikolin Home edredon nordico 300g Ecolofil",
    queryUS: "Utopia Bedding down alternative duvet insert",
  },
  {
    id: "bed-scrunchie-360",
    badge: "📐 Adiós Bajeras Sueltas",
    name: "Bed Scrunchie Tensor 360° para Sábana Bajera",
    subtitle: "Sistema de tensión perimetral completa para colchones altos, toppers y camas articuladas.",
    bestFor: "Fijar sábanas que se levantan de las esquinas cada noche",
    fabric: "Cuerda elástica militar + clips con agarre textil",
    pocketDepth: "Compatible con todas las medidas",
    cluster: "medidas-cuidado-accesorios-cama",
    articleSlug: "mejores-accesorios-cama-tensores-sabanas",
    queryES: "Bed Scrunchie tensor 360 sabana bajera",
    queryUS: "Bed Scrunchie 360 sheet holder straps",
  },
];
