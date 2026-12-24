export const SITE_DOMAIN = "QueSabanaCompro.com";
export const SITE_NAME = "Qué Sábana Compro";
export const SITE_URL = "https://quesabanacompro.com";
export const SITE_TAGLINE =
  "Selector de Medidas de Sábanas, Tejidos y Comparativas de Ropa de Cama";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-23";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  publicName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "sabanas-algodon-hilos",
    name: "Sábanas de Algodón, Percal y Satén",
    shortName: "Algodón e Hilos",
    icon: "🧵",
    badge: "California Design Den · Burrito Blanco · Bassols · Brooklinen",
    description:
      "Análisis por número real de hilos (200 a 600 TC), tejidos percal crujiente vs satén sedoso, algodón egipcio y orgánico GOTS disponibles en Amazon España y USA/Latam.",
    seoTitle: "Sábanas de Algodón, Percal, Satén y Egipcio: Comparativas",
    seoDescription:
      "Compara juegos de sábanas 100% algodón percal, satén 400-600 hilos y algodón egipcio de California Design Den, Burrito Blanco, Bassols, Brooklinen y Lane Linen.",
  },
  {
    id: "sabanas-bambu-lino-seda",
    name: "Sábanas Frescas: Bambú, Tencel, Lino y Seda",
    shortName: "Bambú, Lino y Seda",
    icon: "🌿",
    badge: "Bedsure Bambú · Sijo Tencel · Buffy · LILYSILK · Simple&Opulence",
    description:
      "Fibras botánicas termorreguladoras para personas calurosas, sudoración nocturna y piel sensible: viscosa y lyocell de bambú, Tencel de eucalipto, lino francés lavado y seda Mulberry.",
    seoTitle: "Sábanas de Bambú, Tencel, Lino y Seda Mulberry para Dormir Fresco",
    seoDescription:
      "Descubre las mejores sábanas frescas de bambú, Tencel Lyocell, lino europeo lavado y fundas de seda 22 momme de Bedsure, Sijo, Buffy, LILYSILK y Blissy.",
  },
  {
    id: "sabanas-invierno-microfibra-tallas",
    name: "Invierno, Microfibra y Colchón Alto",
    shortName: "Invierno y Tallas",
    icon: "❄️",
    badge: "Mellanni · Utopia Bedding · CGK · Todocama · Burrito Blanco Franela",
    description:
      "Sábanas térmicas de franela 100% algodón y coralina para invierno, microfibra cepillada sin arrugas y bajeras de bolsillo extra profundo (35 a 45 cm) para colchones altos y camas especiales.",
    seoTitle: "Sábanas de Invierno, Microfibra y Bolsillo Profundo para Colchón Alto",
    seoDescription:
      "Comparativas de sábanas de franela, coralina térmica, microfibra Mellanni y Utopia Bedding, bajeras bolsillo profundo 40 cm, Split King y cuna.",
  },
  {
    id: "edredones-fundas-nordicas-mantas",
    name: "Edredones, Nórdicos, Fundas y Mantas",
    shortName: "Edredones y Mantas",
    icon: "🛌",
    badge: "Pikolin Home · Velfont · Dodo · Bedsure · Reig Martí · YnM",
    description:
      "Rellenos nórdicos de fibra y plumón por gramaje y escala TOG, edredones dúo 4 estaciones, fundas nórdicas de algodón y lino, colchas bouti y mantas pesadas ponderadas.",
    seoTitle: "Edredones, Rellenos Nórdicos, Fundas Nórdicas y Mantas Pesadas",
    seoDescription:
      "Guía y comparativas de rellenos nórdicos Pikolin Home, Velfont, Dodo y Buffy, fundas nórdicas Bedsure, colchas Reig Martí y mantas pesadas YnM y Cura.",
  },
  {
    id: "almohadas-fundas-descanso",
    name: "Almohadas Cervicales, Visco y Fibra",
    shortName: "Almohadas",
    icon: "☁️",
    badge: "Coop Home Goods · Mash · Pikolin Home · Beckham · TEMPUR · Velfont",
    description:
      "Almohadas ergonómicas para dormir de lado, boca arriba o boca abajo: viscoelástica ajustable de copos, núcleo perforado con gel, fibra antiácaros lavable y látex natural.",
    seoTitle: "Almohadas Cervicales, Viscoelásticas, de Fibra y Látex: Comparativa",
    seoDescription:
      "Analizamos Coop Home Goods Original y Eden, Mash Allerban y ViscoMash, Beckham Hotel Collection, Pikolin Home y TEMPUR según postura y altura cervical.",
  },
  {
    id: "protectores-toppers-colchon",
    name: "Protectores Impermeables y Toppers",
    shortName: "Protectores y Toppers",
    icon: "🛡️",
    badge: "Pikolin Home Tencel · Velfont Savia · SafeRest · Linenspa · Zinus",
    description:
      "Protectores impermeables silenciosos y transpirables sin sensación plástica, fundas integrales herméticas antichinches con cremallera y toppers viscoelásticos de 5 a 8 cm.",
    seoTitle: "Protectores de Colchón Impermeables, Antichinches y Toppers Visco",
    seoDescription:
      "Compara protectores Pikolin Home Tencel, Velfont Savia, SafeRest y Linenspa, más toppers viscoelásticos Zinus Green Tea, Todocama y TEMPUR-Adapt.",
  },
  {
    id: "medidas-cuidado-accesorios-cama",
    name: "Medidas, Lavado y Accesorios de Cama",
    shortName: "Medidas y Lavado",
    icon: "📐",
    badge: "Equivalencias ES/USA/Latam · Percarbonato · Bed Scrunchie · Gorilla Grip",
    description:
      "Equivalencias exactas entre camas de España, EE. UU. y Latinoamérica, cálculo de caída y fuelle, lavado antiácaros, blanqueo sin lejía, doblado de bajeras y tensores 360°.",
    seoTitle: "Medidas de Sábanas, Lavado de Ropa de Cama y Accesorios de Dormitorio",
    seoDescription:
      "Aprende a calcular la medida exacta de tus sábanas, blanquear manchas de sudor, lavar nórdicos y evitar que se salga la bajera con tensores Bed Scrunchie.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
