#!/usr/bin/env node
/**
 * Deterministic 200-item Anti-Cannibalization SEO Plan Builder for QueSabanaCompro.com
 * - 130 Transactional (52 single-product, 34 product-type, 18 brand, 16 vs-comparison, 10 top-ranking)
 * - 70 Informational (Google Trends Spanish queries, 0 repetition)
 * - 20 Images strictly on Day-1 flagship transactional items
 * - 40 Day-1 Indexed (20%, 5-6 per cluster) + 160 Vault Drip (80%, 40/month = 1-2/day over 120 days)
 */
import fs from "node:fs";
import path from "node:path";

const LAUNCH_DATE = "2026-12-23";
const VAULT_START = "2026-12-25";

// Exact 20 flagship items with requiresImage: true (all Day-1 indexed)
const IMAGE_SLUGS = new Map([
  [
    "mejores-juegos-de-sabanas-calidad-precio",
    "Crisp white and warm sand folded cotton percale and sateen sheet sets neatly stacked on a minimalist sunlit oak bed frame",
  ],
  [
    "mejores-sabanas-algodon-percal-saten",
    "Close-up editorial photograph of crisp matte white cotton percale sheet overlapping silky ivory sateen bedding on a modern bedroom",
  ],
  [
    "california-design-den-saten-400-hilos",
    "Lustrous 400-thread-count ivory combed cotton sateen bed sheet draped smoothly across a plush hotel-style mattress in soft morning light",
  ],
  [
    "burrito-blanco-vs-bassols-sabanas-algodon",
    "Two distinct premium Spanish cotton bed sheet stacks side by side on a pale travertine bench comparing classic crisp percale and fine combed sateen",
  ],
  [
    "mejores-sabanas-frescas-verano-personas-calurosas",
    "Airy sunlit Mediterranean bedroom with breathable pale sage bamboo and crisp linen summer bed sheets billowing softly beside an open window",
  ],
  [
    "sabanas-bambu-100-viscosa-lyocell",
    "Silky breathable pale eucalyptus-green bamboo viscose sheet corner tucked smoothly over a high modern mattress in calm diffused daylight",
  ],
  [
    "sijo-airyweight-tencel-vs-buffy-breeze",
    "Side-by-side detail of ultra-smooth eucalyptus lyocell cooling bed linens in cloud white and stone gray draped across a contemporary oak bed",
  ],
  [
    "lilysilk-funda-almohada-seda-mulberry-22-momme",
    "Champagne and pearl pure mulberry silk pillowcases resting elegantly on a sunlit minimalist bed next to soft linen bedding",
  ],
  [
    "mejores-sabanas-invierno-franela-coralina",
    "Cozy winter bedroom styled with warm brushed oatmeal cotton flannel sheets and plush soft fleece throw under warm tungsten evening lighting",
  ],
  [
    "sabanas-bajeras-colchon-alto-bolsillo-profundo",
    "Sharp close-up of a deep-pocket fitted sheet gripping tightly around the tall 40cm corner of a thick pillow-top mattress with topper",
  ],
  [
    "mellanni-iconic-vs-utopia-bedding-microfibra",
    "Smooth wrinkle-free brushed microfiber bed sheets in soft slate gray and warm cream arranged neatly on a clean Scandinavian platform bed",
  ],
  [
    "mejores-edredones-rellenos-nordicos",
    "Fluffy baffle-box white down-alternative duvet insert puffed luxuriously on a serene wooden bedroom platform bathed in soft overcast daylight",
  ],
  [
    "mejores-juegos-fundas-nordicas-algodon-lino",
    "Relaxed terracotta and oatmeal washed linen duvet cover with wooden button closure styled naturally in an airy modern apartment bedroom",
  ],
  [
    "pikolin-home-edredon-nordico-ecolofil-300g",
    "Lofty quilted hypoallergenic white autumn-winter duvet resting smoothly across a crisp cotton bed in a bright European flat",
  ],
  [
    "mejores-almohadas-cervicales-viscoelasticas",
    "Ergonomic contoured memory foam cervical pillow beside a breathable bamboo-knit loft pillow arranged on a crisp white mattress",
  ],
  [
    "coop-home-goods-original-almohada-ajustable",
    "Plush quilted bamboo-cover adjustable shredded memory foam pillow propped invitingly on a minimalist walnut headboard bed",
  ],
  [
    "mash-allerban-vs-viscomash-gel-almohadas",
    "Two pristine white supportive sleeping pillows comparing fluffy anti-mite fiber loft against structured gel memory foam on a linen bed",
  ],
  [
    "mejores-protectores-colchon-impermeables-transpirables",
    "Smooth breathable white Tencel terry waterproof mattress protector fitted snugly over a modern pocket-spring mattress corner",
  ],
  [
    "mejores-toppers-sobrecolchones-viscoelasticos",
    "Thick 7cm gel-infused memory foam mattress topper layered cleanly on top of a firm mattress with breathable knit cover in bright natural light",
  ],
  [
    "mejores-accesorios-cama-tensores-sabanas",
    "Tidy corner view under a raised mattress edge showing taut smooth fitted sheet tensioned neatly beside a crisp pleated bed skirt",
  ],
]);

// =========================================================================
// 130 TRANSACTIONAL ARTICLES
// Subtype totals: 10 top-ranking, 52 single-product, 34 product-type, 18 brand, 16 vs-comparison
// =========================================================================

// 10 TOP-RANKING (all Day-1 with images)
const TOP_RANKINGS = [
  {
    cluster: "sabanas-algodon-hilos",
    slug: "mejores-juegos-de-sabanas-calidad-precio",
    kw: "mejores juegos de sabanas calidad precio",
    title: "Mejores Juegos de Sábanas Calidad-Precio en Amazon",
    desc: "Ranking actualizado de los mejores juegos de sábanas en Amazon España y USA: algodón 400 hilos, bambú fresco y microfibra sin arrugas con tabla de medidas.",
    models: ["California Design Den 400 Hilos", "Bedsure 100% Bambú", "Mellanni Iconic", "Burrito Blanco Percal", "Utopia Bedding Microfibra"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "mejores-sabanas-algodon-percal-saten",
    kw: "mejores sabanas 100 algodon",
    title: "Mejores Sábanas 100% Algodón: Percal, Satén y Egipcio",
    desc: "Comparamos las mejores sábanas 100% algodón de Amazon por conteo real de hilos (200 a 600 TC), transpirabilidad, suavidad tras lavados y fuelle.",
    models: ["California Design Den 400 TC", "Burrito Blanco Percal", "Bassols Satén Egipcio", "Brooklinen Classic Percale", "Lane Linen Orgánico"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "mejores-sabanas-frescas-verano-personas-calurosas",
    kw: "mejores sabanas frescas para verano",
    title: "Mejores Sábanas Frescas para Verano y Personas Calurosas",
    desc: "Selección de sábanas que no dan calor: bambú, Tencel de eucalipto, lino lavado y percal 200 hilos para dormir seco toda la noche en Amazon.",
    models: ["Bedsure 100% Bambú", "Sijo AiryWeight Tencel", "Buffy Breeze", "Simple&Opulence Lino", "Coop Home Goods Cool+"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "mejores-sabanas-invierno-franela-coralina",
    kw: "mejores sabanas de invierno",
    title: "Mejores Sábanas de Invierno: Franela Algodón y Coralina",
    desc: "Top juegos de sábanas térmicas para no pasar frío en la cama: franela 100% algodón, coralina y pirineo de Burrito Blanco, Todocama, Estela y Bedsure.",
    models: ["Burrito Blanco Franela Algodón", "Todocama Coralina Térmica", "Bedsure Franela 170 GSM", "Estela Pirineo", "Utopia Bedding Franela"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "mejores-edredones-rellenos-nordicos",
    kw: "mejores edredones y rellenos nordicos",
    title: "Mejores Edredones y Rellenos Nórdicos Calidad-Precio",
    desc: "Comparativa de los mejores rellenos nórdicos de fibra y plumón en Amazon por gramaje (150g a 400g), escala TOG y facilidad de lavado.",
    models: ["Pikolin Home Ecolofil 300g", "Pikolin Home Dúo 4 Estaciones", "Velfont Acarsan", "Dodo Nórdico Cálido", "Buffy Cloud Comforter"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "mejores-juegos-fundas-nordicas-algodon-lino",
    kw: "mejores fundas nordicas amazon",
    title: "Mejores Juegos de Fundas Nórdicas de Algodón y Lino",
    desc: "Analizamos las fundas nórdicas mejor valoradas en Amazon con lazos interiores, cremallera oculta o botones en algodón percal, lino lavado y waffle.",
    models: ["Bedsure Funda Nórdica Waffle", "Burrito Blanco Funda Algodón", "Simple&Opulence Funda Lino", "California Design Den Funda Satén", "Utopia Bedding Funda Microfibra"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "mejores-almohadas-cervicales-viscoelasticas",
    kw: "mejores almohadas para dormir bien",
    title: "Mejores Almohadas para Dormir Bien según tu Postura",
    desc: "Ranking de almohadas viscoelásticas, cervicales, de fibra y gel más recomendadas en Amazon según si duermes de lado, boca arriba o boca abajo.",
    models: ["Coop Home Goods Original", "Beckham Hotel Collection Gel", "Mash ViscoMash Gel", "Pikolin Home Cervical", "TEMPUR-Original"],
  },
  {
    cluster: "protectores-toppers-colchon",
    slug: "mejores-protectores-colchon-impermeables-transpirables",
    kw: "mejores protectores de colchon impermeables",
    title: "Mejores Protectores de Colchón Impermeables y Silenciosos",
    desc: "Comparamos protectores impermeables que no suenan a plástico ni dan calor: Tencel, rizo de algodón y bambú de Pikolin Home, Velfont, SafeRest y Linenspa.",
    models: ["Pikolin Home Impermeable Tencel", "Velfont Savia Tencel", "SafeRest Premium Waterproof", "Velfont Rizo Sanitized", "Linenspa Smooth Waterproof"],
  },
  {
    cluster: "protectores-toppers-colchon",
    slug: "mejores-toppers-sobrecolchones-viscoelasticos",
    kw: "mejores toppers viscoelasticos para colchon",
    title: "Mejores Toppers y Sobrecolchones Viscoelásticos en Amazon",
    desc: "Cómo ablandar un colchón duro con los mejores toppers viscoelásticos de 5 a 8 cm de Zinus, Linenspa, Todocama y TEMPUR-Adapt.",
    models: ["Zinus Green Tea Memory Foam", "Linenspa Gel Swirl Topper", "Todocama Topper Efecto Nube", "TEMPUR-Adapt Topper", "Pikolin Home Topper Visco"],
  },
  {
    cluster: "medidas-cuidado-accesorios-cama",
    slug: "mejores-accesorios-cama-tensores-sabanas",
    kw: "mejores accesorios para cama y sabanas",
    title: "Mejores Accesorios de Cama: Tensores, Cuñas y Organizadores",
    desc: "Selección de los accesorios más útiles en Amazon para el dormitorio: tensores 360° para bajeras, faldones de cama, almohadas cuña y bolsas de vacío.",
    models: ["Bed Scrunchie 360", "Gorilla Grip Sheet Straps", "Utopia Bedding Faldón Plisado", "Kölbs Cuña Antirreflujo", "Spacesaver Bolsas Vacío"],
  },
];

// 52 SINGLE-PRODUCT (Exact verified Amazon flagship models)
const SINGLE_PRODUCTS = [
  // Cluster 1: Algodón (10)
  {
    cluster: "sabanas-algodon-hilos",
    slug: "california-design-den-saten-400-hilos",
    kw: "california design den 400 hilos opiniones",
    title: "California Design Den Satén 400 Hilos: Análisis y Opiniones",
    desc: "Analizamos las sábanas superventas California Design Den 400 hilos 100% algodón: tacto satén, profundidad del bolsillo elástico, frescura y rivales.",
    models: ["California Design Den 400 Hilos", "California Design Den 600 Hilos", "Lane Linen Percal Orgánico", "Brooklinen Luxe Sateen"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "california-design-den-saten-600-hilos",
    kw: "california design den 600 hilos analisis",
    title: "California Design Den 600 Hilos: ¿Tacto Hotel o Demasiado Calor?",
    desc: "Prueba a fondo del juego de sábanas California Design Den 600 hilos de algodón peinado: peso del tejido, transpirabilidad, lavado y comparativa.",
    models: ["California Design Den 600 Hilos", "California Design Den 400 Hilos", "Bassols Satén Peinado"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "california-design-den-percal-organico-300-hilos",
    kw: "california design den percal 300 hilos",
    title: "California Design Den Percal Orgánico 300 Hilos: Análisis Real",
    desc: "Evaluamos el percal 300 hilos GOTS de California Design Den: frescura crujiente mate, arrugas tras lavadora, ajuste en colchones altos y alternativas.",
    models: ["California Design Den Percal 300 Hilos", "Lane Linen Percal Orgánico", "Brooklinen Classic Percale"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "burrito-blanco-juego-sabanas-percal-algodon",
    kw: "burrito blanco juego sabanas algodon opiniones",
    title: "Burrito Blanco Juego de Sábanas Algodón: Análisis y Durabilidad",
    desc: "Revisamos los clásicos juegos de sábanas de algodón de Burrito Blanco en Amazon.es: suavidad tras lavados, medidas de 90 a 180 cm y pros/contras.",
    models: ["Burrito Blanco Percal Algodón", "Bassols Percal 200 Hilos", "Don Algodón Sábanas Lisas"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "bassols-sabanas-saten-algodon-egipcio",
    kw: "sabanas bassols algodon egipcio opiniones",
    title: "Sábanas Bassols Algodón Egipcio: Análisis de Lujo Hotelero",
    desc: "¿Justifican su precio las sábanas de satén y percal peinado Bassols 1790? Analizamos acabados, fibra extralarga, caída y rivales en Amazon.",
    models: ["Bassols Satén Algodón Egipcio", "Burrito Blanco Satén", "Brooklinen Luxe Sateen"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "pikolin-home-sabana-bajera-punto-jersey-algodon",
    kw: "pikolin home sabana bajera punto algodon",
    title: "Pikolin Home Bajera Punto Jersey 100% Algodón: Análisis",
    desc: "Probamos la sábana bajera ajustable de punto elástico Pikolin Home: ajuste sin arrugas en colchones de hasta 32 cm, cero plancha y durabilidad.",
    models: ["Pikolin Home Bajera Punto Jersey", "Bedsure Bajera Algodón", "Utopia Bedding Bajera"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "lane-linen-percal-algodon-organico-gots",
    kw: "lane linen sabanas algodon organico opiniones",
    title: "Lane Linen Percal 100% Algodón Orgánico: Análisis Completo",
    desc: "Opiniones y ficha técnica de las sábanas orgánicas Lane Linen en Amazon: certificación GOTS, tacto fresco de percal, ajuste y comparativa directa.",
    models: ["Lane Linen Percal Orgánico", "California Design Den Percal 300", "Brooklinen Classic Percale"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "brooklinen-classic-percale-270-hilos",
    kw: "brooklinen classic percale opiniones",
    title: "Brooklinen Classic Percale (270 Hilos): Análisis y Alternativas",
    desc: "Evaluamos el percal 270 hilos de Brooklinen: frescura crujiente OEKO-TEX, etiquetas de lado largo/corto, durabilidad real y rivales más económicos.",
    models: ["Brooklinen Classic Percale", "California Design Den Percal 300", "Lane Linen Percal"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "brooklinen-luxe-core-sateen-480-hilos",
    kw: "brooklinen luxe sateen opiniones",
    title: "Brooklinen Luxe Core Sateen (480 Hilos): Análisis Honesto",
    desc: "Todo sobre las sábanas Brooklinen Luxe Sateen 480 hilos: tacto mantecoso, calidez nocturna, encogimiento tras lavados y alternativas en Amazon.",
    models: ["Brooklinen Luxe Core Sateen", "California Design Den 400 Hilos", "Bassols Satén Peinado"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "todocama-juego-sabanas-verano-polialgodon",
    kw: "todocama juego sabanas verano opiniones",
    title: "Todocama Juego de Sábanas Polialgodón 50/50: Análisis",
    desc: "Analizamos las sábanas económicas de verano Todocama en Amazon.es: facilidad de planchado, medidas españolas 90 a 180 cm y cuándo elegir 100% algodón.",
    models: ["Todocama Sábanas Polialgodón", "Burrito Blanco Polialgodón", "Utopia Bedding Microfibra"],
  },

  // Cluster 2: Bambú, Tencel, Lino y Seda (8)
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "bedsure-sabanas-100-viscosa-bambu-cooling",
    kw: "bedsure sabanas bambu opiniones",
    title: "Bedsure Sábanas 100% Bambú Cooling: Análisis y Opiniones",
    desc: "Revisamos a fondo las sábanas refrescantes de viscosa de bambú Bedsure: sensación fría real, ajuste de 40 cm, pilling tras lavados y rivales.",
    models: ["Bedsure 100% Viscosa de Bambú", "Hotel Sheets Direct Bambú", "Sijo AiryWeight Tencel"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "hotel-sheets-direct-sabanas-100-bambu",
    kw: "hotel sheets direct bambu opiniones",
    title: "Hotel Sheets Direct 100% Bambú: Análisis para Calurosos",
    desc: "Evaluamos las sábanas de bambú Hotel Sheets Direct en Amazon: 144 GSM, resistencia al desgarro, suavidad sedosa y comparativa con Bedsure.",
    models: ["Hotel Sheets Direct 100% Bambú", "Bedsure Bambú Cooling", "Coop Home Goods Cool+"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "sijo-airyweight-eucalyptus-tencel-lyocell",
    kw: "sijo airyweight tencel sabanas opiniones",
    title: "Sijo AiryWeight Tencel de Eucalipto: Análisis y Veredicto",
    desc: "Analizamos Sijo AiryWeight 100% Tencel Lyocell: evacuación de sudor nocturno, certificación Asthma & Allergy Friendly, caída y precio frente a Buffy.",
    models: ["Sijo AiryWeight Tencel", "Buffy Breeze Eucalyptus", "Bedsure Bambú"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "buffy-breeze-sabanas-eucalipto-tencel",
    kw: "buffy breeze sabanas eucalipto opiniones",
    title: "Buffy Breeze 100% Eucalipto: Análisis de Sábanas Frías",
    desc: "Ficha técnica y análisis real de Buffy Breeze Sheet Set: teñido natural, tacto helado en verano, arrugas y comparativa con Sijo y bambú.",
    models: ["Buffy Breeze Sheet Set", "Sijo AiryWeight Tencel", "Coop Home Goods Cool+"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "coop-home-goods-cool-plus-sabanas",
    kw: "coop home goods cool plus sabanas opiniones",
    title: "Coop Home Goods Cool+ Sheet Set: Análisis Termorregulador",
    desc: "Probamos las sábanas refrescantes Coop Home Goods Cool+ para personas que sudan mucho: tejido técnico breathable, bolsillos altos y alternativas.",
    models: ["Coop Home Goods Cool+ Sheet Set", "Sijo AiryWeight Tencel", "Bedsure Bambú"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "simple-opulence-sabanas-lino-frances-lavado",
    kw: "simple opulence sabanas lino frances opiniones",
    title: "Simple&Opulence 100% Lino Francés Lavado: Análisis Real",
    desc: "Revisamos las sábanas de lino europeo Simple&Opulence en Amazon: gramaje 170 GSM, suavizado a la piedra, pelusa inicial y durabilidad a años vista.",
    models: ["Simple&Opulence Lino Francés", "Brooklinen Washed Linen", "Bedsure Mezcla Lino Algodón"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "lilysilk-funda-almohada-seda-mulberry-22-momme",
    kw: "lilysilk funda almohada seda 22 momme opiniones",
    title: "LILYSILK Funda de Seda Mulberry 22 Momme: Análisis Completo",
    desc: "Evaluamos la funda de almohada de seda grado 6A LILYSILK 22 momme: reducción de frizz, cuidado facial, cierre con cremallera vs sobre y rivales.",
    models: ["LILYSILK Seda 22 Momme", "Blissy Seda 22 Momme", "ZIMASILK Seda 19 Momme"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "blissy-funda-almohada-seda-mulberry-22-momme",
    kw: "blissy funda almohada seda opiniones",
    title: "Blissy Funda de Almohada Seda 22 Momme: ¿Vale lo que Cuesta?",
    desc: "Análisis honesto de la funda viral Blissy 100% seda Mulberry 22 momme: suavidad, lavado delicado, durabilidad de la cremallera y comparativa con LILYSILK.",
    models: ["Blissy Seda 22 Momme", "LILYSILK Seda 22 Momme", "ZIMASILK Seda 19 Momme"],
  },

  // Cluster 3: Invierno, Microfibra y Tallas (8)
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "mellanni-iconic-collection-microfibra-1800",
    kw: "mellanni iconic collection sabanas opiniones",
    title: "Mellanni Iconic Collection Microfibra: Análisis Superventas",
    desc: "Analizamos las sábanas con más de 300.000 valoraciones en Amazon: Mellanni Iconic Collection, tacto cepillado, resistencia a manchas y cuándo evitarlas.",
    models: ["Mellanni Iconic Collection", "Utopia Bedding Microfibra", "CGK Unlimited Deep Pocket"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "utopia-bedding-juego-sabanas-microfibra-4-piezas",
    kw: "utopia bedding sabanas microfibra opiniones",
    title: "Utopia Bedding Microfibra 4 Piezas: Análisis Calidad-Precio",
    desc: "Todo sobre el juego de sábanas más económico de Amazon.es y Amazon.com: Utopia Bedding 4 piezas, bolsillo de 35 cm, secado rápido y pros/contras.",
    models: ["Utopia Bedding Microfibra 4 Piezas", "Mellanni Iconic", "Amazon Basics Microfibra"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "cgk-unlimited-sabanas-bolsillo-profundo",
    kw: "cgk unlimited sabanas bolsillo profundo opiniones",
    title: "CGK Unlimited Extra Deep Pocket: Análisis para Colchón Alto",
    desc: "Revisamos las sábanas de bolsillo extra profundo CGK Unlimited (hasta 45–53 cm): agarre elástico en colchones con topper, tacto y alternativas.",
    models: ["CGK Unlimited Extra Deep Pocket", "Bedsure GentleSoft Deep Pocket", "Mellanni Iconic"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "bedsure-gentlesoft-sabanas-bolsillo-profundo",
    kw: "bedsure gentlesoft sabanas opiniones",
    title: "Bedsure GentleSoft Bolsillo Profundo: Análisis y Tacto Real",
    desc: "Evaluamos Bedsure GentleSoft en Amazon: textura melocotón, bolsillo profundo de 40 cm, gama cromática neutra y comportamiento tras lavados.",
    models: ["Bedsure GentleSoft Deep Pocket", "Mellanni Iconic", "Utopia Bedding Microfibra"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "burrito-blanco-sabanas-franela-algodon",
    kw: "burrito blanco sabanas franela opiniones",
    title: "Burrito Blanco Sábanas de Franela 100% Algodón: Análisis",
    desc: "Probamos las sábanas de invierno de franela Burrito Blanco en Amazon.es: abrigo natural sin sudoración sintética, resistencia a bolitas y medidas.",
    models: ["Burrito Blanco Franela Algodón", "Bedsure Franela 170 GSM", "Todocama Coralina"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "todocama-sabanas-invierno-coralina-termicas",
    kw: "todocama sabanas coralina invierno opiniones",
    title: "Todocama Sábanas Térmicas Coralina / Brilo: Análisis Invierno",
    desc: "Análisis de las sábanas térmicas de coralina Todocama para casas frías sin calefacción: calor inmediato al acostarse, gramaje y cuidados de lavado.",
    models: ["Todocama Coralina Térmica", "Burrito Blanco Coralina", "Estela Pirineo Térmica"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "bedsure-sabanas-franela-algodon-170-gsm",
    kw: "bedsure sabanas franela algodon opiniones",
    title: "Bedsure Franela 100% Algodón (170 GSM): Análisis y Opiniones",
    desc: "Evaluamos la franela pesada de doble cepillado Bedsure 170 GSM: calidez de invierno, profundidad de bolsillo, pelusa en el primer lavado y rivales.",
    models: ["Bedsure Franela 170 GSM", "Burrito Blanco Franela", "Utopia Bedding Franela"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "amazon-basics-sabanas-microfibra-ligera",
    kw: "amazon basics sabanas microfibra opiniones",
    title: "Amazon Basics Juego de Sábanas Microfibra: ¿Merecen la Pena?",
    desc: "Análisis sincero de las sábanas básicas de Amazon Basics: precio mínimo para camas de invitados o pisos de alquiler, grosor y alternativas mejores.",
    models: ["Amazon Basics Microfibra", "Utopia Bedding Microfibra", "Mellanni Iconic"],
  },

  // Cluster 4: Edredones, Nórdicos y Mantas (9)
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "pikolin-home-edredon-nordico-ecolofil-300g",
    kw: "pikolin home edredon nordico 300g opiniones",
    title: "Pikolin Home Nórdico Fibra Ecolofil 300g: Análisis Superventas",
    desc: "Analizamos el relleno nórdico más vendido en Amazon.es: Pikolin Home 300 g/m² Ecolofil, capacidad térmica real, tacto plumón y lavado en casa.",
    models: ["Pikolin Home Ecolofil 300g", "Pikolin Home Dúo 4 Estaciones", "Velfont Acarsan 300g", "Dodo Nórdico Cálido"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "pikolin-home-edredon-nordico-duo-4-estaciones",
    kw: "pikolin home nordico duo 4 estaciones opiniones",
    title: "Pikolin Home Nórdico Dúo 4 Estaciones (150g + 300g): Análisis",
    desc: "Evaluamos el relleno nórdico desmontable con corchetes de Pikolin Home: cómo rinde en entretiempo e invierno extremo y frente a modelos de 1 sola pieza.",
    models: ["Pikolin Home Dúo 4 Estaciones", "Pikolin Home Ecolofil 300g", "Velfont Dúo Antiácaros"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "velfont-edredon-nordico-antialergico-acarsan",
    kw: "velfont nordico acarsan antialergico opiniones",
    title: "Velfont Nórdico Antialérgico Acarsan Natural: Análisis",
    desc: "Revisamos el edredón nórdico con tratamiento vegetal antiácaros Velfont Acarsan: eficacia certificada tras lavados, ligereza y alternativas.",
    models: ["Velfont Nórdico Acarsan", "Pikolin Home Antiácaros", "Mash Nórdico Allerban"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "dodo-relleno-nordico-sintetico-calido",
    kw: "dodo relleno nordico opiniones",
    title: "Dodo Relleno Nórdico Sintético Cálido: Análisis Europeo",
    desc: "Opiniones y ficha técnica del relleno nórdico francés Dodo en Amazon: aislamiento térmico sin apelmazarse, tallas 140 a 260 cm y durabilidad.",
    models: ["Dodo Nórdico Sintético Cálido", "Pikolin Home Ecolofil 300g", "Utopia Bedding Relleno Bafle"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "buffy-cloud-comforter-relleno-eucalipto",
    kw: "buffy cloud comforter opiniones",
    title: "Buffy Cloud Comforter (Eucalipto Tencel): Análisis Completo",
    desc: "Probamos el edredón ultraligero Buffy Cloud con cubierta de eucalipto y relleno reciclado: tacto nube, frescura para todo el año y mantenimiento.",
    models: ["Buffy Cloud Comforter", "Buffy Breeze Comforter", "Utopia Bedding Relleno Bafle"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "utopia-bedding-relleno-nordico-costura-bafle",
    kw: "utopia bedding relleno nordico opiniones",
    title: "Utopia Bedding Relleno Nórdico Costura Bafle: Análisis",
    desc: "Evaluamos el edredón alternativo al plumón más vendido de Utopia Bedding: costuras en caja, 4 lazos de esquina, ligereza y precio imbatible.",
    models: ["Utopia Bedding Relleno Bafle", "Bedsure Edredón Alternativo", "Pikolin Home Ecolofil"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "bedsure-funda-nordica-textura-waffle",
    kw: "bedsure funda nordica waffle opiniones",
    title: "Bedsure Juego de Funda Nórdica Waffle Gofrada: Análisis",
    desc: "Analizamos la funda nórdica con textura gofrada Bedsure: diseño estético sin arrugas visibles, 8 lazos interiores, cremallera y cuidado de enganches.",
    models: ["Bedsure Funda Nórdica Waffle", "Bedsure Funda Algodón Lavado", "Simple&Opulence Funda Lino"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "ynm-manta-pesada-ponderada-algodon",
    kw: "ynm manta pesada ponderada opiniones",
    title: "YnM Manta Pesada Ponderada (Microperlas): Análisis Real",
    desc: "Revisamos la manta con peso más popular de Amazon: YnM de algodón transpirable, cómo elegir entre 5, 7 y 9 kg, distribución de perlas y lavado.",
    models: ["YnM Manta Pesada Algodón", "Cura of Sweden Pearl Classic", "BlanQuil Manta Pesada"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "reig-marti-colcha-bouti-jacquard-entretiempo",
    kw: "reig marti colcha bouti opiniones",
    title: "Reig Martí Colcha Bouti Jacquard: Análisis Diseño Español",
    desc: "Analizamos las colchas bouti de entretiempo y verano Reig Martí en Amazon.es: caída sobre camas con canapé, resistencia textil y tallas reales.",
    models: ["Reig Martí Colcha Bouti Jacquard", "Burrito Blanco Colcha Bouti", "Bedsure Colcha Acolchada"],
  },

  // Cluster 5: Almohadas (8)
  {
    cluster: "almohadas-fundas-descanso",
    slug: "coop-home-goods-original-almohada-ajustable",
    kw: "coop home goods original almohada opiniones",
    title: "Coop Home Goods Original Adjustable Pillow: Análisis #1",
    desc: "Evaluamos la almohada ajustable de espuma viscoelástica triturada Coop Home Goods Original: bolsa extra de relleno, funda Lulltra y ajuste por postura.",
    models: ["Coop Home Goods Original", "Coop Home Goods Eden Cool+", "Beckham Hotel Collection Gel"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "coop-home-goods-eden-cool-gel-almohada",
    kw: "coop home goods eden opiniones",
    title: "Coop Home Goods Eden Cool+ Gel: Análisis para Calurosos",
    desc: "Probamos la versión refrescante Coop Home Goods Eden con gel refrigerante y fuelle lateral de 5 cm: frescura nocturna frente al modelo Original.",
    models: ["Coop Home Goods Eden Cool+", "Coop Home Goods Original", "TEMPUR-Cloud Breeze"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "beckham-hotel-collection-almohadas-gel-pack-2",
    kw: "beckham hotel collection almohadas opiniones",
    title: "Beckham Hotel Collection Gel (Pack 2): Análisis Superventas",
    desc: "Análisis de las almohadas efecto hotel más vendidas en Amazon: firmeza media blanda, funda 250 hilos, recuperación tras lavadora y para quién sirven.",
    models: ["Beckham Hotel Collection Pack 2", "Utopia Bedding Almohadas Pack 2", "Coop Home Goods Original"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "mash-almohada-allerban-fibra-antiacaros",
    kw: "mash almohada allerban opiniones",
    title: "Almohada Mash Allerban Fibra Antiácaros: Análisis Completo",
    desc: "Revisamos la clásica almohada española Mash Allerban con fibra Dacron antiácaros: lavable a 40 °C, firmeza media adaptable y tallas de 70 a 150 cm.",
    models: ["Mash Allerban Fibra", "Mash ViscoMash Gel", "Velfont Acarsan Almohada"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "mash-almohada-viscomash-gel-viscoelastica",
    kw: "mash viscomash gel almohada opiniones",
    title: "Almohada Mash ViscoMash Gel: Análisis Viscoelástico",
    desc: "Evaluamos la almohada de núcleo viscoelástico con partículas de gel Mash ViscoMash: soporte cervical, transpirabilidad, doble funda y opiniones reales.",
    models: ["Mash ViscoMash Gel", "Mash Allerban", "Pikolin Home Viscoelástica Cervical"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "pikolin-home-almohada-viscoelastica-cervical",
    kw: "pikolin home almohada viscoelastica opiniones",
    title: "Pikolin Home Almohada Viscoelástica Cervical: Análisis",
    desc: "Analizamos la almohada viscoelástica Pikolin Home con funda de Aloe Vera o Tencel: alivio cervical para dormir de lado y boca arriba y relación calidad-precio.",
    models: ["Pikolin Home Viscoelástica Cervical", "Mash ViscoMash Gel", "Elviros Cervical Contorno"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "tempur-original-almohada-cervical-ergonomica",
    kw: "tempur original almohada cervical opiniones",
    title: "TEMPUR-Original Almohada Cervical: Análisis Alta Gama",
    desc: "¿Merece la inversión la almohada ergonómica TEMPUR-Original? Analizamos su espuma de alta densidad, elección de talla S/M/L y periodo de adaptación.",
    models: ["TEMPUR-Original Cervical", "TEMPUR-Cloud Pillow", "Elviros Cervical Contorno"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "elviros-almohada-cervical-contorno-ergonomica",
    kw: "elviros almohada cervical contorno opiniones",
    title: "Elviros Almohada Cervical Ergonómica de Contorno: Análisis",
    desc: "Evaluamos la almohada ortopédica Elviros con forma de mariposa en Amazon: doble altura para cuello, reposabrazos lateral y funda refrescante.",
    models: ["Elviros Cervical Contorno", "TEMPUR-Original Cervical", "Pikolin Home Cervical"],
  },

  // Cluster 6: Protectores y Toppers (6)
  {
    cluster: "protectores-toppers-colchon",
    slug: "pikolin-home-protector-colchon-impermeable-tencel",
    kw: "pikolin home protector colchon tencel opiniones",
    title: "Pikolin Home Protector Impermeable Tencel: Análisis Real",
    desc: "Probamos el protector de colchón impermeable e hipertranspirable de Tencel Pikolin Home: cero ruido plástico, frescura y altura máxima de faldón.",
    models: ["Pikolin Home Protector Tencel", "Velfont Savia Tencel", "SafeRest Waterproof Protector"],
  },
  {
    cluster: "protectores-toppers-colchon",
    slug: "velfont-protector-colchon-savia-tencel-impermeable",
    kw: "velfont protector colchon savia opiniones",
    title: "Velfont Protector Impermeable Savia Tencel: Análisis",
    desc: "Analizamos el protector termorregulador Velfont Savia con fibra botánica Tencel y membrana Neotherm silenciosa: ajuste hasta 30–35 cm y lavado.",
    models: ["Velfont Savia Tencel", "Velfont Rizo Algodón Sanitized", "Pikolin Home Protector Tencel"],
  },
  {
    cluster: "protectores-toppers-colchon",
    slug: "saferest-premium-waterproof-mattress-protector",
    kw: "saferest protector colchon impermeable opiniones",
    title: "SafeRest Premium Waterproof Protector: Análisis en Amazon",
    desc: "Evaluamos el protector de rizo de algodón hipoalergénico más vendido en Amazon.com: barrera contra líquidos y ácaros sin vinilo ni ftalatos.",
    models: ["SafeRest Premium Waterproof", "Linenspa Smooth Waterproof", "Velfont Rizo Sanitized"],
  },
  {
    cluster: "protectores-toppers-colchon",
    slug: "linenspa-funda-colchon-hermetica-antichinches",
    kw: "linenspa funda colchon cremallera antichinches opiniones",
    title: "Linenspa Funda Integral Hermética Antichinches: Análisis",
    desc: "Análisis de la funda completa con cremallera de 6 caras Linenspa: protección impermeable 360° contra chinches, ácaros y humedad para colchones de 20 a 30 cm.",
    models: ["Linenspa Funda Hermética Cremallera", "Velfont Funda Antichinches", "Pikolin Home Funda Integral"],
  },
  {
    cluster: "protectores-toppers-colchon",
    slug: "zinus-green-tea-topper-viscoelastico",
    kw: "zinus green tea topper viscoelastico opiniones",
    title: "Zinus Green Tea Memory Foam Topper: Análisis Calidad-Precio",
    desc: "Revisamos el sobrecolchón viscoelástico con té verde Zinus en grosores de 5 y 7.5 cm: alivio de presión en colchones duros, calor y descompresión.",
    models: ["Zinus Green Tea Topper", "Linenspa Gel Swirl Topper", "Todocama Topper Viscoelástico"],
  },
  {
    cluster: "protectores-toppers-colchon",
    slug: "linenspa-gel-swirl-memory-foam-topper",
    kw: "linenspa gel swirl topper opiniones",
    title: "Linenspa Gel Swirl Memory Foam Topper: Análisis 5 y 7.5 cm",
    desc: "Analizamos el topper viscoelástico con gel refrigerante Linenspa: qué grosor elegir según tu peso, olor inicial, sujeción bajo la bajera y rivales.",
    models: ["Linenspa Gel Swirl Topper", "Zinus Green Tea Topper", "TEMPUR-Adapt Topper"],
  },

  // Cluster 7: Accesorios (3)
  {
    cluster: "medidas-cuidado-accesorios-cama",
    slug: "bed-scrunchie-tensor-360-sabana-bajera",
    kw: "bed scrunchie tensor sabanas opiniones",
    title: "Bed Scrunchie Tensor 360° para Sábana Bajera: Análisis Real",
    desc: "Probamos el tensor perimetral Bed Scrunchie para que la bajera nunca vuelva a soltarse de las esquinas: instalación, agarre textil y comparativa.",
    models: ["Bed Scrunchie 360", "Gorilla Grip Sheet Straps", "Tensores en Cruz Elásticos"],
  },
  {
    cluster: "medidas-cuidado-accesorios-cama",
    slug: "gorilla-grip-sheet-straps-tensores-pinzas",
    kw: "gorilla grip tensores sabanas opiniones",
    title: "Gorilla Grip Sheet Straps (Pinzas Metálicas): Análisis",
    desc: "Evaluamos las bandas elásticas con pinzas metálicas recubiertas Gorilla Grip: sujeción en esquinas de colchones altos sin rasgar algodón ni bambú.",
    models: ["Gorilla Grip Sheet Straps", "Bed Scrunchie 360", "RayTour Tensores Bajera"],
  },
  {
    cluster: "medidas-cuidado-accesorios-cama",
    slug: "kolbs-almohada-cuna-antirreflujo-viscoelastica",
    kw: "almohada cuna antirreflujo kolbs opiniones",
    title: "Kölbs Almohada Cuña Antirreflujo Viscoelástica: Análisis",
    desc: "Analizamos la almohada en cuña inclinada Kölbs con funda jacquard lavable: inclinación ergonómica para reflujo gástrico, ronquidos y lectura en cama.",
    models: ["Kölbs Almohada Cuña", "Brentwood Home Zuma Wedge", "Pikolin Home Cuña Cervical"],
  },
];

// 34 PRODUCT-TYPE (Distinct materials, mattress heights, special sizes, sleeper types)
const PRODUCT_TYPES = [
  // Cluster 1 (6)
  {
    cluster: "sabanas-algodon-hilos",
    slug: "sabanas-percal-100-algodon-200-300-hilos",
    kw: "sabanas percal 100 algodon",
    title: "Mejores Sábanas de Percal 100% Algodón (200 a 300 Hilos)",
    desc: "Guía de compra de sábanas de percal mate y crujiente: frescura transpirable de hotel clásico con modelos reales de Burrito Blanco, Brooklinen y Lane Linen.",
    models: ["Brooklinen Classic Percale", "California Design Den Percal 300", "Burrito Blanco Percal", "Lane Linen Orgánico"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "sabanas-saten-algodon-400-600-hilos-hotel",
    kw: "sabanas saten algodon estilo hotel",
    title: "Mejores Sábanas de Satén de Algodón Estilo Hotel 5 Estrellas",
    desc: "Comparamos juegos de sábanas de satén peinado de 400 a 600 hilos con brillo sutil y tacto sedoso disponibles en Amazon España y USA.",
    models: ["California Design Den 400 TC", "California Design Den 600 TC", "Bassols Satén Peinado", "Brooklinen Luxe Sateen"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "sabanas-algodon-egipcio-fibra-extralarga",
    kw: "mejores sabanas algodon egipcio autentico",
    title: "Sábanas de Algodón Egipcio Auténtico: Cómo Elegir y Mejores",
    desc: "Cómo distinguir el algodón egipcio real de fibra extralarga (certificado CEA) y comparativa de los mejores modelos verificados en Amazon.",
    models: ["Bassols Algodón Egipcio", "Pure Parima Giza Cotton", "Chateau Home Collection Egyptian", "Thread Spread 1000TC"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "sabanas-algodon-organico-gots-hipoalergenicas",
    kw: "sabanas algodon organico gots",
    title: "Mejores Sábanas de Algodón Orgánico Certificado GOTS",
    desc: "Selección de ropa de cama ecológica libre de pesticidas y blanqueantes ópticos para pieles sensibles y dormitorios sostenibles en Amazon.",
    models: ["Lane Linen Percal Orgánico GOTS", "California Design Den Orgánico", "Boll & Branch Signature", "Quince Organic Percale"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "sabanas-punto-jersey-algodon-sin-plancha",
    kw: "sabanas punto jersey algodon",
    title: "Mejores Sábanas de Punto Jersey 100% Algodón Sin Plancha",
    desc: "El tacto elástico de tu camiseta favorita en la cama: comparativa de sábanas y bajeras de punto jersey de Pikolin Home, Bedsure y Bare Home.",
    models: ["Pikolin Home Bajera Jersey", "Bedsure Jersey Knit Algodón", "Bare Home Jersey Knit", "Utopia Bedding Jersey"],
  },
  {
    cluster: "sabanas-algodon-hilos",
    slug: "sabanas-blancas-hosteleria-airbnb-lavado-intensivo",
    kw: "sabanas blancas hosteleria airbnb resistentes",
    title: "Mejores Sábanas Blancas para Hostelería y Airbnb (Uso Intensivo)",
    desc: "Sábanas resistentes a lavados a 60 °C, secadora diaria y manchas: algodón percal y mezcla polialgodón profesional para apartamentos turísticos.",
    models: ["Utopia Bedding Pack Hostelería", "Burrito Blanco Percal Blanco", "California Design Den Blanco 400", "Pikolin Home Bajera Blanca"],
  },

  // Cluster 2 (5)
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "sabanas-bambu-100-viscosa-lyocell",
    kw: "mejores sabanas de bambu 100",
    title: "Mejores Sábanas de Bambú 100%: Viscosa y Lyocell Cooling",
    desc: "Comparativa de las mejores sábanas de bambú en Amazon para dormir fresco sin sudar: Bedsure, Hotel Sheets Direct, Cozy Earth y Cariloha.",
    models: ["Bedsure 100% Viscosa de Bambú", "Hotel Sheets Direct Bambú", "Cozy Earth Bamboo", "Bedsure Lyocell Bambú"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "sabanas-tencel-eucalipto-sudoracion-nocturna",
    kw: "mejores sabanas tencel eucalipto",
    title: "Mejores Sábanas de Tencel Lyocell de Eucalipto Antifrescor",
    desc: "Las fibras de eucalipto lideran la absorción de humedad nocturna: analizamos Sijo AiryWeight, Buffy Breeze, West Elm y alternativas en Amazon.",
    models: ["Sijo AiryWeight Tencel", "Buffy Breeze Eucalyptus", "Eucalypso Classic", "Olive + Crate Tencel"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "sabanas-lino-lavado-100-natural-europeo",
    kw: "mejores sabanas de lino 100 natural",
    title: "Mejores Sábanas de Lino Lavado 100% Natural en Amazon",
    desc: "Guía de compra de sábanas de lino europeo y francés (160–180 GSM) certificadas OEKO-TEX que se vuelven más suaves con cada año de uso.",
    models: ["Simple&Opulence Lino Francés", "Brooklinen Washed Linen", "Bedsure Lino Lavado", "DAPU 100% French Linen"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "fundas-almohada-seda-mulberry-piel-cabello",
    kw: "mejores fundas almohada seda mulberry",
    title: "Mejores Fundas de Almohada de Seda Mulberry (19–25 Momme)",
    desc: "Comparamos fundas de seda natural 100% grado 6A para evitar el frizz y arrugas nocturnas: LILYSILK, Blissy, ZIMASILK y Slip.",
    models: ["LILYSILK 22 Momme", "Blissy 22 Momme", "ZIMASILK 19 Momme", "Slip Pure Silk"],
  },
  {
    cluster: "sabanas-bambu-lino-seda",
    slug: "sabanas-refrescantes-efecto-frio-qmax",
    kw: "sabanas enfriamiento qmax calor extremo",
    title: "Mejores Sábanas Efecto Frío (Q-Max > 0.4) para Calor Extremo",
    desc: "Analizamos los tejidos técnicos refrescantes de nylon-bambú y eucalipto con alto índice Q-Max para veranos sin aire acondicionado.",
    models: ["Coop Home Goods Cool+", "Rest Evercool Cooling Sheets", "Bedsure Cooling Nylon-Bambú", "Sijo AiryWeight"],
  },

  // Cluster 3 (7)
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "sabanas-bajeras-colchon-alto-bolsillo-profundo",
    kw: "sabanas bajeras colchon alto bolsillo profundo",
    title: "Mejores Sábanas Bajeras Bolsillo Profundo (35, 40 y 45 cm)",
    desc: "Soluciona para siempre las bajeras que se salen en colchones gruesos o con topper: comparativa de modelos Deep Pocket y Extra Deep Pocket en Amazon.",
    models: ["CGK Unlimited Extra Deep Pocket", "Bedsure GentleSoft 40 cm", "California Design Den Deep Pocket", "Pikolin Home Bajera Alta"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "sabanas-franela-100-algodon-invierno",
    kw: "mejores sabanas franela algodon invierno",
    title: "Mejores Sábanas de Franela 100% Algodón que No Hacen Bolitas",
    desc: "Comparamos juegos de sábanas de franela cepillada de alto gramaje (160–190 GSM) de Burrito Blanco, Bedsure, Eddie Bauer y Pinzon.",
    models: ["Burrito Blanco Franela Algodón", "Bedsure Franela 170 GSM", "Pinzon Heavyweight Flannel", "Eddie Bauer Flannel"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "sabanas-termicas-coralina-nacarina-sedalina",
    kw: "mejores sabanas coralina sedalina invierno",
    title: "Mejores Sábanas Térmicas de Coralina, Nacarina y Sedalina",
    desc: "Para dormitorios muy fríos en invierno: comparativa de sábanas polares ultrasuaves de Todocama, Burrito Blanco, Estela y Manterol.",
    models: ["Todocama Coralina Térmica", "Burrito Blanco Coralina", "Estela Nacarina", "Manterol Sedalina"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "sabanas-microfibra-cepillada-sin-arrugas",
    kw: "mejores sabanas microfibra sin arrugas",
    title: "Mejores Sábanas de Microfibra Cepillada Económicas sin Plancha",
    desc: "Selección de los juegos de sábanas de microfibra de 100–120 GSM más resistentes, suaves y económicos de Amazon: Mellanni, Utopia, Bedsure y CGK.",
    models: ["Mellanni Iconic", "Utopia Bedding Microfibra", "Bedsure GentleSoft", "CGK Unlimited"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "sabanas-king-size-180x200-200x200-gran-caida",
    kw: "mejores sabanas king size 180x200 200x200",
    title: "Mejores Sábanas King Size (180×200 y 200×200 cm) de Gran Caída",
    desc: "Evita sábanas cortas en camas grandes: comparativa de juegos King europeos y King USA (193×203) con encimeras anchas y bajeras firmes.",
    models: ["California Design Den King 400", "Burrito Blanco Cama 180/200", "Bedsure Bambú King", "Bassols King Satén"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "sabanas-cama-articulada-split-king-gemelas",
    kw: "sabanas cama articulada split king",
    title: "Mejores Sábanas para Cama Articulada y Split King (Gemelas)",
    desc: "Qué sábanas usar cuando cada somier se eleva por separado: packs con dos bajeras Twin XL (90×200) y una encimera compartida en Amazon.",
    models: ["CGK Unlimited Split King", "Bedsure Split King Deep Pocket", "California Design Den Split King", "Pikolin Home Bajera 90x200"],
  },
  {
    cluster: "sabanas-invierno-microfibra-tallas",
    slug: "sabanas-cuna-60x120-maxicuna-70x140-algodon",
    kw: "mejores sabanas cuna 60x120 70x140 algodon",
    title: "Mejores Sábanas de Cuna (60×120) y Maxicuna (70×140) Algodón",
    desc: "Seguridad infantil y ajuste tenso sin pliegues: mejores juegos de sábanas 100% algodón orgánico y transpirable para cuna de bebé en Amazon.",
    models: ["Burrito Blanco Sábanas Cuna", "Pikolin Home Bajera Cuna", "Burt's Bees Baby Organic", "Interbaby Cuna Algodón"],
  },

  // Cluster 4 (6)
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "rellenos-nordicos-plumon-pluma-natural",
    kw: "mejores rellenos nordicos plumon natural",
    title: "Mejores Rellenos Nórdicos de Plumón Natural (90%–95% Duvet)",
    desc: "Calor ultraligero sin peso: analizamos rellenos de plumón de oca y pato con alto Fill Power (CUIN) y certificación RDS de Pikolin Home, Mash y Dodo.",
    models: ["Pikolin Home Plumón 90%", "Mash Plumón Duvet 92%", "Dodo Plumón Natural", "Brooklinen Down Comforter"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "rellenos-nordicos-fibra-hipoalergenica-lavables",
    kw: "mejores rellenos nordicos fibra hipoalergenica",
    title: "Mejores Rellenos Nórdicos de Fibra Hipoalergénica Lavables",
    desc: "Alternativas antiácaros al plumón lavables en lavadora doméstica sin apelmazarse: Pikolin Home Ecolofil, Velfont Acarsan, Utopia y Buffy.",
    models: ["Pikolin Home Ecolofil 300g", "Velfont Acarsan Natural", "Utopia Bedding Bafle", "Buffy Cloud Comforter"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "edredones-nordicos-4-estaciones-duo-desmontables",
    kw: "mejores edredones nordicos 4 estaciones duo",
    title: "Mejores Edredones Nórdicos 4 Estaciones (Dúo Desmontables)",
    desc: "Dos rellenos en uno unidos por corchetes para todo el año: comparativa de gramajes 125g+250g y 150g+300g de Pikolin Home, Velfont y Todocama.",
    models: ["Pikolin Home Dúo 4 Estaciones", "Velfont Dúo Antiácaros", "Todocama Nórdico Dúo", "Dodo 4 Estaciones"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "fundas-nordicas-lino-algodon-lavado-minimalista",
    kw: "mejores fundas nordicas lino lavado",
    title: "Mejores Fundas Nórdicas de Lino y Algodón Lavado Estilo Nórdico",
    desc: "Estética relajada sin necesidad de plancha: comparativa de fundas nórdicas de lino europeo y washed cotton con cierre oculto en Amazon.",
    models: ["Simple&Opulence Funda Lino", "Bedsure Algodón Lavado", "Brooklinen Washed Linen Duvet", "Burrito Blanco Algodón"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "colchas-bouti-primavera-verano-entretiempo",
    kw: "mejores colchas bouti verano entretiempo",
    title: "Mejores Colchas Bouti Ligeras para Primavera y Verano",
    desc: "Viste la cama en entretiempo sin pasar calor: colchas bouti termoselladas y jacquard de Reig Martí, Burrito Blanco, Bedsure y ForenTex.",
    models: ["Reig Martí Bouti Jacquard", "Bedsure Colcha Bouti Reversible", "Burrito Blanco Bouti", "ForenTex Colcha Verano"],
  },
  {
    cluster: "edredones-fundas-nordicas-mantas",
    slug: "mantas-pesadas-ponderadas-ansiedad-insomnio",
    kw: "mejores mantas pesadas ponderadas dormir",
    title: "Mejores Mantas Pesadas (Weighted Blankets) de 5, 7 y 9 kg",
    desc: "Comparamos mantas ponderadas con microperlas de vidrio silenciosas y tejido de punto grueso de YnM, Cura of Sweden, BlanQuil y Bedsure.",
    models: ["YnM Manta Pesada Algodón", "Cura of Sweden Pearl Classic", "BlanQuil Manta Pesada", "Bedsure Weighted Blanket"],
  },

  // Cluster 5 (5)
  {
    cluster: "almohadas-fundas-descanso",
    slug: "almohadas-dormir-de-lado-hombro-cervical",
    kw: "mejores almohadas para dormir de lado",
    title: "Mejores Almohadas para Dormir de Lado y Evitar Dolor de Cuello",
    desc: "Altura media-alta (12 a 15 cm) para alinear cervicales y hombro: comparativa de Coop Home Goods, Pikolin Home, Mash y TEMPUR.",
    models: ["Coop Home Goods Original", "Mash ViscoMash Alta", "TEMPUR-Original M/L", "Pikolin Home Viscoelástica"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "almohadas-bajas-blandas-dormir-boca-abajo",
    kw: "mejores almohadas para dormir boca abajo",
    title: "Mejores Almohadas Bajas y Blandas para Dormir Boca Abajo",
    desc: "Evita la hiperextensión cervical con almohadas finas (7 a 10 cm) y blandas de Mash, Pikolin Home, Bluewave Bedding y Coop regulable.",
    models: ["Bluewave Bedding Ultra Slim", "Mash Fibra Baja", "Coop Home Goods Original", "Pikolin Home Fibra Suave"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "almohadas-latex-natural-transpirables",
    kw: "mejores almohadas latex natural",
    title: "Mejores Almohadas de Látex Natural 100% Transpirables",
    desc: "Elasticidad inmediata, perforación anticalor e indeformabilidad durante años: comparativa de almohadas de látex Pikolin Home, Mash y Talalay.",
    models: ["Pikolin Home Látex Perforado", "Mash Almohada Látex", "Brooklyn Bedding Talalay", "Velfont Látex Doble Funda"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "almohadas-refrescantes-gel-verano",
    kw: "mejores almohadas refrescantes gel calor",
    title: "Mejores Almohadas Refrescantes con Gel para Verano",
    desc: "Di adiós a dar la vuelta a la almohada cada hora: modelos con gel refrigerante, carbono activo y fundas Tencel de Coop Eden, Mash y Tempur.",
    models: ["Coop Home Goods Eden Cool+", "Mash ViscoMash Gel", "TEMPUR-Cloud Breeze Dual Cooling", "Beckham Hotel Gel"],
  },
  {
    cluster: "almohadas-fundas-descanso",
    slug: "almohadas-corporales-largas-body-pillow",
    kw: "mejores almohadas corporales largas body pillow",
    title: "Mejores Almohadas Corporales Largas (Body Pillows) en Amazon",
    desc: "Soporte integral para rodillas, cadera y postura lateral: analizamos almohadas largas de 135–150 cm de Coop Home Goods, Utopia y Bedsure.",
    models: ["Coop Home Goods Body Pillow", "Utopia Bedding Body Pillow", "Bedsure Almohada Corporal", "Pikolin Home Almohada 150 cm"],
  },

  // Cluster 6 (4)
  {
    cluster: "protectores-toppers-colchon",
    slug: "fundas-colchon-integrales-antichinches-cremallera",
    kw: "mejores fundas colchon antichinches cremallera",
    title: "Mejores Fundas Integrales Antichinches y Antiácaros con Cremallera",
    desc: "Cierre hermético de 6 caras con solapa de seguridad microsellada: comparativa de Velfont Antichinches, Linenspa, SafeRest y Pikolin Home.",
    models: ["Velfont Funda Antichinches", "Linenspa Funda Hermética", "SafeRest Encasement", "Pikolin Home Funda Integral"],
  },
  {
    cluster: "protectores-toppers-colchon",
    slug: "cubrecolchones-acolchados-transpirables-algodon",
    kw: "mejores cubrecolchones acolchados algodon",
    title: "Mejores Cubrecolchones Acolchados Transpirables de Algodón",
    desc: "Añade un plus de mullidez lavable sin cambiar el colchón: comparativa de Pikolin Home Aloe Vera, Velfont Silk/Algodón y Bedsure Pillow Top.",
    models: ["Pikolin Home Cubrecolchón Acolchado", "Velfont Cubrecolchón Algodón", "Bedsure Mattress Pad", "Todocama Cubrecolchón"],
  },
  {
    cluster: "protectores-toppers-colchon",
    slug: "protectores-colchon-impermeables-cama-ninos-bebes",
    kw: "mejores protectores impermeables cama ninos",
    title: "Mejores Protectores Impermeables para Camas de Niños y Bebés",
    desc: "Protección total contra escapes nocturnos sin ruido plástico ni sudoración, lavables a 60 °C: Pikolin Home Tencel, Velfont Rizo y SafeRest.",
    models: ["Pikolin Home Protector Tencel", "Velfont Rizo 100% Algodón", "SafeRest Waterproof", "Todocama Protector Infantil"],
  },
  {
    cluster: "protectores-toppers-colchon",
    slug: "toppers-viscoelasticos-5-7-cm-colchon-duro",
    kw: "mejor topper para colchon muy duro",
    title: "Mejores Toppers de 5 a 7 cm para Ablandar un Colchón Muy Duro",
    desc: "Cuándo elegir 5 cm vs 7.5 cm de espuma viscoelástica o gel refrescante para aliviar puntos de presión en hombros y caderas.",
    models: ["Zinus Green Tea 7.5 cm", "Linenspa Gel Swirl 7.5 cm", "Todocama Topper Confort 6 cm", "TEMPUR-Adapt 7.5 cm"],
  },

  // Cluster 7 (1)
  {
    cluster: "medidas-cuidado-accesorios-cama",
    slug: "tensores-sujetadores-elasticos-sabana-bajera",
    kw: "mejores tensores para sabana bajera",
    title: "Mejores Tensores y Sujetadores para que No se Salga la Bajera",
    desc: "Comparamos tensores 360° perimetrales, tirantes en cruz y pinzas de esquina con protección textil de Bed Scrunchie, Gorilla Grip y RayTour.",
    models: ["Bed Scrunchie 360", "Gorilla Grip Sheet Straps", "RayTour Tensores en Cruz", "Ruban Pinzas Bajera"],
  },
];

// 18 BRAND GUIDES (Real Amazon bedding leaders)
const BRANDS = [
  { cluster: "sabanas-algodon-hilos", slug: "marca-california-design-den-sabanas", kw: "california design den sabanas marca", title: "Sábanas California Design Den: Comparativa de Modelos (300–1000 Hilos)", desc: "Guía completa de la marca California Design Den en Amazon: diferencias entre Percal 300, Satén 400, 600 y 800 hilos y cuál elegir.", models: ["California Design Den 400 TC", "California Design Den 600 TC", "California Design Den Percal 300"] },
  { cluster: "sabanas-algodon-hilos", slug: "marca-burrito-blanco-sabanas-ropa-cama", kw: "burrito blanco sabanas catalogo opiniones", title: "Ropa de Cama Burrito Blanco: Mejores Sábanas, Franela y Fundas", desc: "Analizamos las gamas de Burrito Blanco en Amazon.es: percal 100% algodón, polialgodón, franela de invierno, coralina y fundas nórdicas.", models: ["Burrito Blanco Percal", "Burrito Blanco Franela", "Burrito Blanco Coralina"] },
  { cluster: "sabanas-algodon-hilos", slug: "marca-bassols-sabanas-lujo-espana", kw: "bassols ropa de cama opiniones", title: "Bassols 1790 Ropa de Cama: Análisis de sus Gamas de Lujo", desc: "Todo sobre Bassols en Amazon: diferencias entre algodón peinado 200 hilos, satén 300–600 hilos, algodón egipcio y lino de alta hostelería.", models: ["Bassols Satén Egipcio", "Bassols Percal Peinado", "Bassols Lino"] },
  { cluster: "sabanas-algodon-hilos", slug: "marca-brooklinen-sabanas-fundas", kw: "brooklinen sabanas espana usa opiniones", title: "Brooklinen: Comparativa entre Classic Percale, Luxe Sateen y Linen", desc: "Desglosamos el catálogo estrella de Brooklinen: qué línea elegir según tu clima, tallas USA y equivalencias en Europa.", models: ["Brooklinen Classic Percale", "Brooklinen Luxe Sateen", "Brooklinen Washed Linen"] },
  { cluster: "sabanas-algodon-hilos", slug: "marca-don-algodon-sabanas-hogar", kw: "don algodon sabanas opiniones", title: "Sábanas Don Algodón: Análisis de Colecciones y Calidad Real", desc: "Revisamos los juegos de sábanas y fundas nórdicas Don Algodón en Amazon.es: diseños actuales, composición real algodón vs mezcla y durabilidad.", models: ["Don Algodón Sábanas 100% Algodón", "Don Algodón Polialgodón", "Don Algodón Funda Nórdica"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "marca-bedsure-sabanas-mantas-fundas", kw: "bedsure ropa de cama opiniones", title: "Bedsure Ropa de Cama: Mejores Sábanas de Bambú, Mantas y Fundas", desc: "Guía definitiva de Bedsure en Amazon: diferenciamos sus líneas estrella (100% Bambú, GentleSoft, Franela, Waffle y Sherpa).", models: ["Bedsure Bambú Cooling", "Bedsure GentleSoft", "Bedsure Funda Waffle", "Bedsure Manta Sherpa"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "marca-lilysilk-seda-mulberry-cama", kw: "lilysilk seda opiniones catalogo", title: "LILYSILK Seda Mulberry: Diferencias entre 19, 22 y 25 Momme", desc: "Cómo elegir fundas de almohada y sábanas de seda LILYSILK en Amazon según momme, tipo de cierre y presupuesto real.", models: ["LILYSILK 19 Momme", "LILYSILK 22 Momme", "LILYSILK 25 Momme"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "marca-sijo-ropa-cama-eucalipto-tencel", kw: "sijo ropa de cama tencel opiniones", title: "Sijo Home: Comparativa de Sábanas, Fundas y Nórdicos de Eucalipto", desc: "Analizamos la gama termorreguladora de Sijo (AiryWeight Tencel, French Linen y Clima) para durmientes calurosos.", models: ["Sijo AiryWeight Tencel", "Sijo French Linen", "Sijo Clima Duvet"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "marca-mellanni-sabanas-microfibra-algodon", kw: "mellanni sabanas marca opiniones", title: "Sábanas Mellanni: Comparativa entre Iconic, Algodón y Franela", desc: "Más allá de la microfibra superventas: comparamos toda la gama Mellanni en Amazon (Iconic 1800, 100% algodón orgánico y franela).", models: ["Mellanni Iconic Microfibra", "Mellanni Algodón Orgánico", "Mellanni Franela"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "marca-utopia-bedding-ropa-cama-amazon", kw: "utopia bedding opiniones catalogo", title: "Utopia Bedding en Amazon: Sábanas, Nórdicos, Almohadas y Protectores", desc: "Qué merece la pena comprar de Utopia Bedding y dónde conviene subir de gama: análisis real de sus superventas económicos.", models: ["Utopia Bedding Microfibra", "Utopia Bedding Relleno Bafle", "Utopia Bedding Pack Almohadas"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "marca-todocama-sabanas-protectores-toppers", kw: "todocama opiniones sabanas toppers", title: "Todocama: Análisis de sus Sábanas Térmicas, Protectores y Toppers", desc: "Revisamos el catálogo español de Todocama en Amazon.es: relación calidad-precio en coralina de invierno, cubrecolchones y toppers visco.", models: ["Todocama Coralina", "Todocama Topper Visco", "Todocama Protector Impermeable"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "marca-estela-sabanas-invierno-algodon", kw: "estela sabanas opiniones espana", title: "Sábanas Estela: Análisis de Gamas de Algodón, Franela y Pirineo", desc: "Conoce la firma textil española Estela en Amazon.es: colores lisos combinables, tejidos térmicos de invierno y tallas exactas.", models: ["Estela Percal Liso", "Estela Franela", "Estela Pirineo Térmica"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "marca-pikolin-home-descanso-ropa-cama", kw: "pikolin home catalogo opiniones amazon", title: "Pikolin Home en Amazon: Mejores Nórdicos, Protectores y Almohadas", desc: "Guía completa de Pikolin Home: comparamos sus rellenos Ecolofil y plumón, protectores Tencel, bajeras jersey y almohadas cervicales.", models: ["Pikolin Home Ecolofil 300g", "Pikolin Home Protector Tencel", "Pikolin Home Visco Cervical"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "marca-dodo-edredones-almohadas", kw: "dodo edredones almohadas opiniones", title: "Edredones y Almohadas Dodo: Análisis de Gamas Francesas en Amazon", desc: "Evaluamos la gama térmica de rellenos nórdicos y almohadas Dodo: modelos ligeros, templados y cálidos con tratamientos hipoalergénicos.", models: ["Dodo Nórdico Cálido", "Dodo 4 Estaciones", "Dodo Almohada Fibra"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "marca-reig-marti-colchas-edredones", kw: "reig marti colchas edredones opiniones", title: "Reig Martí: Mejores Colchas Bouti, Edredones Sherpa y Plaids", desc: "Análisis de diseño textil y confección española Reig Martí en Amazon.es: colecciones jacquard de verano y edredones con borreguillo.", models: ["Reig Martí Bouti Jacquard", "Reig Martí Edredón Sherpa", "Reig Martí Manta Plaid"] },
  { cluster: "almohadas-fundas-descanso", slug: "marca-mash-almohadas-nordicos", kw: "mash almohadas catalogo opiniones", title: "Almohadas y Nórdicos Mash: Comparativa Allerban, ViscoMash y Fibra", desc: "Qué modelo de Mash elegir según tu postura y alergias: comparamos Allerban, ViscoMash Gel, Suprelle Memory y Ergofibra.", models: ["Mash Allerban", "Mash ViscoMash Gel", "Mash Suprelle Memory"] },
  { cluster: "almohadas-fundas-descanso", slug: "marca-coop-home-goods-almohadas-sabanas", kw: "coop home goods catalogo opiniones", title: "Coop Home Goods: Comparativa entre Original, Eden y Línea Cool+", desc: "Guía de toda la marca Coop Home Goods en Amazon: almohadas ajustables, body pillows y sábanas refrescantes Cool+.", models: ["Coop Home Goods Original", "Coop Home Goods Eden Cool+", "Coop Home Goods Cool+ Sheets"] },
  { cluster: "protectores-toppers-colchon", slug: "marca-velfont-protectores-fundas-colchon", kw: "velfont protectores colchon catalogo opiniones", title: "Velfont: Comparativa de Protectores Impermeables, Savia y Antichinches", desc: "Guía experta de Velfont en Amazon.es: diferencias entre Savia Tencel, Rizo Sanitized, Acarsan antiácaros y fundas herméticas.", models: ["Velfont Savia Tencel", "Velfont Rizo Sanitized", "Velfont Funda Antichinches"] },
];

// 16 VS-COMPARISONS (Direct head-to-head Amazon commercial duels)
const VS_COMPARISONS = [
  { cluster: "sabanas-algodon-hilos", slug: "burrito-blanco-vs-bassols-sabanas-algodon", kw: "burrito blanco vs bassols sabanas", title: "Burrito Blanco vs Bassols: Tradición Algodón vs Lujo Hotelero", desc: "Enfrentamos Burrito Blanco y Bassols en calidad de algodón, número de hilos, acabados, precio y durabilidad real en lavadora.", models: ["Burrito Blanco Percal Algodón", "Bassols Satén Algodón Egipcio"] },
  { cluster: "sabanas-algodon-hilos", slug: "california-design-den-400-vs-600-hilos", kw: "california design den 400 vs 600 hilos", title: "California Design Den 400 vs 600 Hilos: ¿Merece la Pena Subir?", desc: "Duelo directo entre los dos bestsellers de California Design Den: frescura en verano, peso del tejido, arrugas y relación calidad-precio.", models: ["California Design Den 400 Hilos", "California Design Den 600 Hilos"] },
  { cluster: "sabanas-algodon-hilos", slug: "brooklinen-classic-percale-vs-luxe-sateen", kw: "brooklinen percale vs sateen", title: "Brooklinen Classic Percale vs Luxe Sateen: ¿Crujiente o Sedoso?", desc: "Comparamos 270 hilos percal frente a 480 hilos satén de Brooklinen parámetro por parámetro para acertar con tu clima y tacto.", models: ["Brooklinen Classic Percale", "Brooklinen Luxe Core Sateen"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "sijo-airyweight-tencel-vs-buffy-breeze", kw: "sijo airyweight vs buffy breeze", title: "Sijo AiryWeight Tencel vs Buffy Breeze: ¿Cuál Enfría Más?", desc: "Comparativa de las dos mejores sábanas de eucalipto Tencel Lyocell: evacuación de sudor, durabilidad tras lavados, tallas y precio.", models: ["Sijo AiryWeight Tencel", "Buffy Breeze Eucalyptus"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "bedsure-bambu-vs-hotel-sheets-direct", kw: "bedsure bambu vs hotel sheets direct", title: "Bedsure Bambú vs Hotel Sheets Direct: Duelo para Calurosos", desc: "Frente a frente entre las dos sábanas 100% bambú más vendidas en Amazon: frescura, grosor GSM, ajuste profundo y pilling.", models: ["Bedsure 100% Viscosa de Bambú", "Hotel Sheets Direct 100% Bambú"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "lilysilk-vs-blissy-funda-seda-22-momme", kw: "lilysilk vs blissy funda seda", title: "LILYSILK vs Blissy (22 Momme): ¿Qué Funda de Seda Comprar?", desc: "Comparamos grado de seda 6A, costuras, cremallera oculta, colores disponibles y precio real entre LILYSILK y Blissy.", models: ["LILYSILK Seda 22 Momme", "Blissy Seda 22 Momme"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "mellanni-iconic-vs-utopia-bedding-microfibra", kw: "mellanni vs utopia bedding sabanas", title: "Mellanni Iconic vs Utopia Bedding: Duelo de Microfibra en Amazon", desc: "Comparamos las dos marcas rey de microfibra en Amazon: suavidad tras 50 lavados, altura de bolsillo, transpirabilidad y precio.", models: ["Mellanni Iconic Collection", "Utopia Bedding Microfibra 4 Piezas"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "cgk-unlimited-vs-bedsure-gentlesoft-deep-pocket", kw: "cgk unlimited vs bedsure gentlesoft", title: "CGK Unlimited vs Bedsure GentleSoft: Mejor Bajera Colchón Alto", desc: "¿Qué juego de bolsillo profundo aguanta mejor un colchón de 38–42 cm con topper? Comparamos ajuste elástico y suavidad.", models: ["CGK Unlimited Extra Deep Pocket", "Bedsure GentleSoft Deep Pocket"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "pikolin-home-ecolofil-vs-dodo-nordico", kw: "pikolin home vs dodo relleno nordico", title: "Pikolin Home Ecolofil 300g vs Dodo Nórdico: ¿Cuál Abriga Mejor?", desc: "Enfrentamos dos rellenos nórdicos superventas en Amazon.es: reparto de fibra, peso sobre el cuerpo, lavado y durabilidad.", models: ["Pikolin Home Ecolofil 300g", "Dodo Nórdico Cálido"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "ynm-vs-cura-of-sweden-manta-pesada", kw: "ynm vs cura of sweden manta pesada", title: "YnM vs Cura of Sweden: ¿Qué Manta Pesada Elegir para Dormir?", desc: "Comparamos confort térmico, ruido de relleno, funda lavable y relación calidad-precio entre YnM y Cura of Sweden.", models: ["YnM Manta Pesada Algodón", "Cura of Sweden Pearl Classic"] },
  { cluster: "almohadas-fundas-descanso", slug: "mash-allerban-vs-viscomash-gel-almohadas", kw: "mash allerban vs viscomash", title: "Mash Allerban vs ViscoMash Gel: Fibra Antiácaros vs Visco", desc: "Duelo interno de Mash en Amazon.es: cuándo elegir la frescura lavable de Allerban y cuándo el soporte cervical de ViscoMash.", models: ["Mash Allerban Fibra", "Mash ViscoMash Gel"] },
  { cluster: "almohadas-fundas-descanso", slug: "coop-home-goods-original-vs-eden-cool", kw: "coop home goods original vs eden", title: "Coop Home Goods Original vs Eden Cool+: ¿Vale la Diferencia?", desc: "Comparamos relleno con gel, fuelle perimetral de 5 cm, frescura real en verano y firmeza entre Coop Original y Coop Eden.", models: ["Coop Home Goods Original", "Coop Home Goods Eden Cool+"] },
  { cluster: "almohadas-fundas-descanso", slug: "beckham-hotel-collection-vs-coop-home-goods", kw: "beckham hotel collection vs coop home goods", title: "Beckham Hotel Collection vs Coop Home Goods: Duelo en Amazon", desc: "Pack de 2 almohadas efecto hotel económicas frente a almohada viscoelástica ajustable de gama alta: cuál elegir según tu cuello.", models: ["Beckham Hotel Collection Gel", "Coop Home Goods Original"] },
  { cluster: "protectores-toppers-colchon", slug: "pikolin-home-tencel-vs-velfont-savia-protector", kw: "pikolin home tencel vs velfont savia", title: "Pikolin Home Tencel vs Velfont Savia: Mejor Protector Impermeable", desc: "Frente a frente entre los dos protectores impermeables Tencel más vendidos de España: transpirabilidad, ruido y altura máxima.", models: ["Pikolin Home Protector Tencel", "Velfont Savia Tencel"] },
  { cluster: "protectores-toppers-colchon", slug: "saferest-vs-linenspa-protector-impermeable", kw: "saferest vs linenspa mattress protector", title: "SafeRest vs Linenspa: Protectores Impermeables Frente a Frente", desc: "Rizo de algodón SafeRest contra superficie lisa ultrasilenciosa Linenspa: cuál protege mejor sin alterar el tacto del colchón.", models: ["SafeRest Premium Waterproof", "Linenspa Smooth Waterproof"] },
  { cluster: "protectores-toppers-colchon", slug: "zinus-green-tea-vs-linenspa-gel-swirl-topper", kw: "zinus green tea vs linenspa topper", title: "Zinus Green Tea vs Linenspa Gel Swirl: Mejor Topper Viscoelástico", desc: "Comparamos firmeza, disipación de calor, grosores de 5 y 7.5 cm y recuperación en los dos toppers estrella de Amazon.", models: ["Zinus Green Tea Topper", "Linenspa Gel Swirl Topper"] },
];

// =========================================================================
// 70 INFORMATIONAL ARTICLES (100% Google Trends Spanish queries, 0 overlap)
// =========================================================================
const INFORMATIONAL = [
  // Cluster 7: Medidas, Lavado y Accesorios (24)
  { cluster: "medidas-cuidado-accesorios-cama", slug: "guia-medidas-sabanas-espana-usa-latinoamerica", kw: "medidas de sabanas segun tamano de colchon", title: "Guía Maestra de Medidas de Sábanas: España, USA y Latinoamérica", desc: "Tabla completa de medidas de sábana bajera, encimera y funda de almohada según el tamaño del colchón en España, Estados Unidos y Latam.", models: ["California Design Den 400 Hilos", "Burrito Blanco Percal"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "diferencia-cama-queen-king-california-king-full-twin", kw: "diferencia entre cama queen king full twin", title: "Diferencia entre Cama Twin, Full, Queen, King y California King", desc: "Dimensiones exactas en centímetros y pulgadas de cada tamaño internacional para comprar sábanas en Amazon sin equivocarte de talla.", models: ["CGK Unlimited Deep Pocket", "Bedsure Bambú"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "que-medida-sabanas-cama-135-150-160-180-200", kw: "que medida de sabanas para cama de 150 135 180", title: "Qué Medida de Sábanas Comprar para Cama de 135, 150, 160, 180 y 200", desc: "Ancho exacto de bajera y caída óptima de encimera para camas matrimoniales europeas de 190 y 200 cm de largo.", models: ["Burrito Blanco Percal", "Pikolin Home Bajera Jersey"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "equivalencia-camas-latinoamerica-plazas-queen-king", kw: "medidas sabanas 1 plaza 1.5 plazas 2 plazas queen king", title: "Equivalencia de Sábanas en Latinoamérica: 1, 1.5, 2 Plazas, Queen y King", desc: "Cómo traducir medidas de Perú, Chile, Argentina, Colombia y México a tallas de Amazon.com (Twin, Full, Queen, King) sin fallar.", models: ["Mellanni Iconic", "California Design Den 400 Hilos"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "como-medir-altura-colchon-fuelle-sabana-bajera", kw: "como medir altura colchon fuelle sabana bajera", title: "Cómo Medir la Altura del Colchón y Calcular el Fuelle de la Bajera", desc: "Aprende la fórmula exacta (+6 cm de remetido) para elegir bolsillo estándar o Deep Pocket y evitar que la bajera se levante por la noche.", models: ["CGK Unlimited Extra Deep Pocket", "Bed Scrunchie 360"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "cuanto-debe-colgar-sabana-encimera-edredon", kw: "cuanto debe colgar sabana encimera y edredon", title: "Cuántos Centímetros Debe Colgar la Sábana Encimera y el Edredón", desc: "Calcula la caída lateral ideal según el grosor de tu colchón y si duermes solo o en pareja para no destaparte al girarte.", models: ["Pikolin Home Ecolofil 300g", "Burrito Blanco Percal"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "medidas-almohadas-estandar-queen-king-europeas", kw: "medidas de almohadas y fundas estandar queen king", title: "Medidas de Almohadas y Fundas: Estándar, Queen, King y Europeas", desc: "Guía de equivalencias entre almohadas españolas largas (70, 75, 90, 135, 150 cm) y americanas (50×66, 50×76, 50×91 cm).", models: ["Coop Home Goods Original", "LILYSILK Seda 22 Momme"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "como-doblar-sabana-bajera-elastico-rapido", kw: "como doblar sabana bajera con elastico", title: "Cómo Doblar una Sábana Bajera con Elástico en 30 Segundos", desc: "Método paso a paso con esquinas encajadas para que tus sábanas bajeras queden rectangulares, planas y ocupen la mitad en el armario.", models: ["Bedsure GentleSoft", "Utopia Bedding Microfibra"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "por-que-se-sale-sabana-bajera-soluciones", kw: "por que se sale la sabana bajera soluciones", title: "Por Qué se Sale la Sábana Bajera Cada Noche y 5 Soluciones Reales", desc: "Las 4 causas técnicas que desenganchan las esquinas de tu sábana bajera y cómo fijarla definitivamente con fuelle profundo o tensores.", models: ["Bed Scrunchie 360", "Gorilla Grip Sheet Straps"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "cada-cuanto-tiempo-lavar-sabanas-fundas-almohada", kw: "cada cuanto tiempo lavar las sabanas", title: "Cada Cuánto Tiempo Hay que Lavar Sábanas, Fundas y Nórdicos", desc: "Frecuencia recomendada por dermatólogos e higienistas en verano, invierno, con alergias o mascotas para mantener a raya ácaros y sebo.", models: ["Velfont Protector Savia", "Mash Allerban"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "temperatura-lavar-sabanas-algodon-bambu-lino-microfibra", kw: "a que temperatura lavar las sabanas", title: "A Qué Temperatura Lavar Sábanas según el Tejido sin Encogerlas", desc: "Tabla exacta de grados (30 °C, 40 °C, 60 °C) y centrifugado para algodón, bambú, Tencel, lino, seda, franela y microfibra.", models: ["Lane Linen Percal Orgánico", "Bedsure Bambú"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "como-blanquear-sabanas-amarillas-percarbonato-sin-lejia", kw: "como blanquear sabanas amarillas sudor percarbonato", title: "Cómo Blanquear Sábanas y Almohadas Amarillas con Percarbonato", desc: "Protocolo seguro con percarbonato de sodio y secado solar para eliminar manchas de sudor y sebo sin quemar ni amarillear el algodón con lejía.", models: ["California Design Den Blanco 400", "Pikolin Home Protector Tencel"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "por-que-no-usar-suavizante-microfibra-bambu-tencel", kw: "por que no usar suavizante en sabanas microfibra bambu", title: "Por Qué No Debes Usar Suavizante en Microfibra, Bambú ni Protectores", desc: "Descubre cómo las siliconas del suavizante taponan las fibras transpirables, arruinan la membrana impermeable y generan mal olor.", models: ["Bedsure Bambú Cooling", "Pikolin Home Protector Tencel"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "como-evitar-quitar-bolitas-pilling-sabanas", kw: "como evitar y quitar bolitas pilling sabanas", title: "Cómo Evitar y Quitar las Bolitas (Pilling) de las Sábanas", desc: "Por qué aparecen bolitas por fricción o fibra corta, qué tejidos resisten mejor y cómo eliminarlas sin perforar el tejido.", models: ["Brooklinen Classic Percale", "California Design Den 400 Hilos"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "lavar-sabanas-nuevas-antes-estrenar-primer-lavado", kw: "hay que lavar sabanas nuevas antes de usarlas", title: "¿Hay que Lavar las Sábanas Nuevas Antes de Estrenarlas?", desc: "Qué son los aprestos textiles, cómo hacer el primer lavado fijador de color y cuánto encoge el algodón o lino tras estrenarlo.", models: ["Burrito Blanco Percal", "Simple&Opulence Lino"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "quitar-manchas-sangre-sudor-maquillaje-sabanas", kw: "como quitar manchas de sangre sudor maquillaje sabanas", title: "Cómo Quitar Manchas de Sangre, Sudor y Maquillaje de las Sábanas", desc: "Guía rápida de quitamanchas caseros con agua fría, oxígeno activo y jabón enzimático para salvar sábanas blancas y de color.", models: ["Pikolin Home Protector Tencel", "Utopia Bedding Microfibra"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "suavizar-sabanas-algodon-lino-asperas-vinagre", kw: "como suavizar sabanas asperas algodon vinagre", title: "Cómo Suavizar Sábanas de Algodón o Lino Ásperas de Forma Natural", desc: "Usa vinagre blanco de limpieza y bicarbonato para disolver restos de cal y detergente que endurecen el percal y el lino.", models: ["Simple&Opulence Lino Francés", "Lane Linen Percal"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "secar-sabanas-piso-pequeno-sin-olor-humedad", kw: "como secar sabanas en casa sin olor humedad", title: "Cómo Secar Sábanas en Piso Pequeño o Días de Lluvia sin Olor", desc: "Técnicas de tendido, centrifugado óptimo y uso correcto de pelotas de lana en secadora para evitar humedad y arrugas.", models: ["Mellanni Iconic", "Bedsure GentleSoft"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "esquinas-de-hospital-hacer-cama-estilo-hotel", kw: "como hacer esquinas de hospital cama hotel", title: "Esquinas de Hospital: Cómo Hacer la Cama Tensa Estilo Hotel", desc: "Paso a paso visual de la técnica de pliegue en ángulo de 45° para sujetar la sábana encimera y vestir la cama por capas impecables.", models: ["California Design Den 400 Hilos", "Bassols Satén"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "organizar-guardar-juegos-sabanas-armario-temporada", kw: "como guardar juegos de sabanas y edredones cambio temporada", title: "Cómo Organizar Sábanas y Guardar Edredones al Cambiar de Temporada", desc: "El truco de guardar cada juego dentro de su funda de almohada y cuándo sí o no usar bolsas al vacío con plumón.", models: ["Spacesaver Bolsas Vacío", "Pikolin Home Ecolofil"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "cuantos-juegos-sabanas-necesitas-por-cama", kw: "cuantos juegos de sabanas necesito por cama", title: "Cuántos Juegos de Sábanas Necesitas por Cama (Regla de los 3)", desc: "Planificación inteligente de stock textil para viviendas habituales, camas infantiles y apartamentos turísticos sin saturar el armario.", models: ["Utopia Bedding Microfibra", "Burrito Blanco Percal"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "ropa-cama-con-perros-gatos-pelos-zarpas", kw: "que sabanas usar con perros y gatos pelos", title: "Qué Ropa de Cama Usar si Duermes con Perros o Gatos", desc: "Por qué el percal tupido repele pelos y uñas mientras la microfibra los atrae por estática y el satén se engancha fácilmente.", models: ["Brooklinen Classic Percale", "SafeRest Waterproof Protector"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "quitar-olor-cerrado-humedad-sabanas-guardadas", kw: "como quitar olor a cerrado de sabanas guardadas", title: "Cómo Quitar el Olor a Cerrado o Rancio de Sábanas Guardadas", desc: "Elimina bacterias de humedad acumulada en armarios sin enmascarar con perfumes fuertes usando vinagre blanco, bicarbonato y ventilación.", models: ["Velfont Protector Savia", "Burrito Blanco Percal"] },
  { cluster: "medidas-cuidado-accesorios-cama", slug: "vestir-cama-estilo-hotel-5-estrellas-capas", kw: "como vestir una cama estilo hotel 5 estrellas", title: "Cómo Vestir una Cama Estilo Hotel 5 Estrellas por Capas", desc: "El orden profesional de protector, bajera tensa, encimera, nórdico doblado a tres cuartos, cuadrantes y plaid para transformar tu dormitorio.", models: ["Bassols Satén Peinado", "Reig Martí Bouti Jacquard"] },

  // Cluster 1: Ciencia del Algodón e Hilos (8)
  { cluster: "sabanas-algodon-hilos", slug: "cuantos-hilos-debe-tener-una-buena-sabana", kw: "cuantos hilos debe tener una buena sabana", title: "Cuántos Hilos Debe Tener una Buena Sábana: 200, 300, 400 o 1000", desc: "La verdad textil sobre el conteo de hilos: por qué 200 a 400 hilos de fibra larga superan en frescura y vida útil a etiquetas infladas.", models: ["California Design Den 400 Hilos", "Brooklinen Classic Percale"] },
  { cluster: "sabanas-algodon-hilos", slug: "percal-vs-saten-algodon-diferencias-reales", kw: "percal vs saten diferencias sabanas", title: "Percal vs Satén de Algodón: Diferencias en Frescura, Tacto y Brillo", desc: "Comparativa técnica del entramado 1×1 (percal) frente al 4×1 (satén): cuál arruga más, cuál dura más y cuál elegir según tu clima.", models: ["Brooklinen Classic Percale", "California Design Den 400 Hilos"] },
  { cluster: "sabanas-algodon-hilos", slug: "mito-sabanas-1500-1800-hilos-microfibra-gsm", kw: "sabanas 1800 hilos verdad o marketing", title: "El Mito de las Sábanas de 1500 o 1800 Hilos: Hilos vs GSM", desc: "Por qué la microfibra de poliéster no se mide en hilos reales y cómo leer el gramaje GSM para no pagar de más por marketing.", models: ["Mellanni Iconic", "California Design Den 400 Hilos"] },
  { cluster: "sabanas-algodon-hilos", slug: "algodon-egipcio-vs-pima-vs-supima-peinado", kw: "algodon egipcio vs pima vs supima sabanas", title: "Algodón Egipcio vs Pima/Supima vs Peinado: Cómo Detectar Calidad", desc: "Longitud de fibra, resistencia al pilling y sellos oficiales para reconocer algodón auténtico de alta gama en fichas de Amazon.", models: ["Bassols Algodón Egipcio", "Lane Linen Orgánico"] },
  { cluster: "sabanas-algodon-hilos", slug: "polialgodon-50-50-vs-100-algodon-ventajas", kw: "polialgodon vs 100 algodon sabanas", title: "Polialgodón (50/50) vs 100% Algodón: Arrugas, Calor y Duración", desc: "Cuándo compensa la mezcla algodón-poliéster sin plancha y cuándo necesitas 100% algodón puro para evitar sudoración nocturna.", models: ["Todocama Polialgodón", "Burrito Blanco 100% Algodón"] },
  { cluster: "sabanas-algodon-hilos", slug: "certificaciones-oeko-tex-gots-european-flax", kw: "que significa oeko tex gots ropa de cama", title: "Qué Significan OEKO-TEX Standard 100, GOTS y European Flax", desc: "Guía práctica para verificar sellos reales de ausencia de tóxicos, tintes seguros y trazabilidad en sábanas y edredones.", models: ["Lane Linen Orgánico GOTS", "Simple&Opulence Lino"] },
  { cluster: "sabanas-algodon-hilos", slug: "sabanas-blancas-vs-oscuras-negras-ventajas", kw: "sabanas blancas vs oscuras ventajas desventajas", title: "Sábanas Blancas vs Oscuras: Manchas, Desteñido y Sensación Térmica", desc: "Por qué los hoteles usan siempre blanco puro, qué manchas delata cada tono y cómo evitar que las sábanas oscuras pierdan color.", models: ["Burrito Blanco Percal Blanco", "Bedsure GentleSoft"] },
  { cluster: "sabanas-algodon-hilos", slug: "comprar-juegos-sabanas-completos-vs-piezas-sueltas", kw: "comprar juego sabanas completo o piezas sueltas", title: "¿Conviene Comprar Juegos de Sábanas Completos o Piezas Sueltas?", desc: "Cómo ahorrar renovando solo la sábana bajera (la que antes se desgasta) y combinar colores sin acumular encimeras sin uso.", models: ["Pikolin Home Bajera Jersey", "California Design Den 400 Hilos"] },

  // Cluster 2: Bambú, Tencel, Lino y Seda (8)
  { cluster: "sabanas-bambu-lino-seda", slug: "viscosa-bambu-vs-lyocell-bambu-vs-tencel-eucalipto", kw: "bambu vs tencel eucalipto sabanas", title: "Viscosa de Bambú vs Lyocell de Bambú vs Tencel de Eucalipto", desc: "Diferencias de proceso ecológico, resistencia en mojado, tacto frío y evacuación de humedad entre las 3 fibras botánicas de moda.", models: ["Bedsure 100% Bambú", "Sijo AiryWeight Tencel"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "lino-vs-algodon-percal-verano-calor", kw: "lino vs algodon percal verano", title: "Lino vs Algodón Percal en Verano: Cuál Regula Mejor el Calor", desc: "Comparamos absorción de humedad, tacto rústico vs crujiente, arrugas naturales y longevidad entre sábanas de lino y percal.", models: ["Simple&Opulence Lino Francés", "Brooklinen Classic Percale"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "sabanas-sudoracion-nocturna-sofocos-menopausia", kw: "que sabanas usar si sudo mucho por la noche", title: "Qué Tejido de Sábanas Usar para Sudoración Nocturna y Sofocos", desc: "Cómo elegir fibra, gramaje y protector de colchón para cortar el ciclo de humedad nocturna y despertar seco.", models: ["Sijo AiryWeight Tencel", "Pikolin Home Protector Tencel"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "que-es-momme-seda-mulberry-vs-saten-poliester", kw: "que es momme seda mulberry vs saten poliester", title: "Qué Es el Momme (19, 22, 25) en Seda Mulberry vs Satén Sintético", desc: "Aprende a distinguir seda natural 100% de morera del satén barato de poliéster y qué densidad de momme ofrece mejor duración.", models: ["LILYSILK 22 Momme", "Blissy 22 Momme"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "beneficios-funda-almohada-seda-cabello-rizado-acne", kw: "funda almohada seda beneficios pelo rizado piel", title: "Beneficios Reales de Dormir con Funda de Seda para Pelo y Piel", desc: "Qué dice la dermatología sobre la fricción en cabello rizado (método curly), hidratación nocturna y control del acné frente al algodón.", models: ["LILYSILK 22 Momme", "ZIMASILK 19 Momme"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "como-lavar-funda-almohada-seda-mulberry", kw: "como lavar funda de almohada de seda natural", title: "Cómo Lavar Fundas de Almohada de Seda Natural sin Estropearlas", desc: "Detergente de pH neutro sin enzimas, bolsa de malla, temperatura fría y secado a la sombra para conservar el brillo de la seda.", models: ["LILYSILK 22 Momme", "Blissy 22 Momme"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "ropa-cama-piel-atopica-dermatitis-sensible", kw: "mejores sabanas piel atopica dermatitis alergias", title: "Ropa de Cama para Piel Atópica, Dermatitis y Piel Sensible", desc: "Fibras ultrasuaves sin fricción ni químicos residuales (Tencel, algodón orgánico GOTS y seda) y pautas de aclarado extra.", models: ["Sijo AiryWeight Tencel", "Lane Linen Orgánico GOTS"] },
  { cluster: "sabanas-bambu-lino-seda", slug: "por-que-mis-sabanas-dan-calor-leer-etiqueta", kw: "por que mis sabanas dan calor etiqueta composicion", title: "Por Qué tus Sábanas Dan Calor aunque Ponga «Transpirables»", desc: "Aprende a detectar poliéster camuflado, tejidos excesivamente cerrados y protectores con base de PVC que atrapan el vapor corporal.", models: ["Bedsure 100% Bambú", "Velfont Protector Savia"] },

  // Cluster 3: Invierno, Microfibra y Tallas Especiales (7)
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "franela-vs-coralina-sedalina-pirineo-invierno", kw: "franela vs coralina vs sedalina diferencias", title: "Franela vs Coralina vs Sedalina vs Pirineo: Guía de Invierno", desc: "Comparamos transpirabilidad, tacto inicial, peso, electricidad estática y sudoración de los 4 grandes tejidos de invierno.", models: ["Burrito Blanco Franela Algodón", "Todocama Coralina"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "que-es-gramaje-gsm-sabanas-franela-microfibra", kw: "que es el gramaje gsm en sabanas", title: "Qué Significa el Gramaje (GSM / g/m²) en Sábanas y Mantas", desc: "Interpreta fácilmente el peso por metro cuadrado: de 90 GSM en microfibra ligera a 180 GSM en franela pesada y 240 GSM en coralina.", models: ["Bedsure Franela 170 GSM", "Mellanni Iconic"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "electricidad-estatica-sabanas-mantas-como-quitarla", kw: "como quitar electricidad estatica sabanas mantas", title: "Electricidad Estática en Sábanas y Mantas: Por Qué Pasa y Solución", desc: "Cómo eliminar los chispazos nocturnos en microfibra y coralina controlando humedad ambiental, secadora y fibras naturales.", models: ["Burrito Blanco Franela", "Bedsure 100% Bambú"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "sabanas-colchon-190-vs-200-cm-largo", kw: "sabanas para colchon 190 vs 200 cm largo", title: "Colchón de 190 cm vs 200 cm de Largo: Cómo Evitar Arrugas", desc: "¿Sirve una sábana de 200 cm en colchón de 190 cm y al revés? Guía de compatibilidad exacta para bajeras y protectores.", models: ["Pikolin Home Bajera Jersey", "Burrito Blanco Percal"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "como-elegir-sabanas-si-usas-topper-viscoelastico", kw: "que sabanas comprar si tengo topper colchon", title: "Cómo Elegir Sábanas si Usas un Topper de 5 a 8 cm en el Colchón", desc: "Suma correctamente la altura del colchón + topper, decide si envolver ambos juntos y evita que el sobrecolchón se desplace.", models: ["CGK Unlimited Extra Deep Pocket", "Zinus Green Tea Topper"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "medidas-sabanas-cuna-minicuna-maxicuna-seguridad", kw: "medidas sabanas cuna minicuna maxicuna bebe", title: "Medidas de Sábanas para Minicuna, Cuna y Maxicuna Seguras", desc: "Dimensiones exactas (50×80, 60×120, 70×140 cm) y pautas pediátricas de ajuste tenso y transpirabilidad para bebés.", models: ["Burrito Blanco Cuna Algodón", "Pikolin Home Bajera Cuna"] },
  { cluster: "sabanas-invierno-microfibra-tallas", slug: "ropa-cama-casas-humedas-cerca-del-mar", kw: "mejor ropa de cama humedad cerca del mar", title: "Qué Ropa de Cama Elegir para Habitaciones Húmedas o Costa", desc: "Tejidos antimoho de secado rápido (lino, Tencel y percal ligero) y protectores transpirables para evitar la sensación fría y pegajosa.", models: ["Simple&Opulence Lino", "Pikolin Home Protector Tencel"] },

  // Cluster 4: Edredones, Nórdicos y Mantas (9)
  { cluster: "edredones-fundas-nordicas-mantas", slug: "escala-tog-edredones-nordicos-temperatura-dormitorio", kw: "que es escala tog edredon nordico gramaje", title: "Escala TOG y Gramaje en Edredones: Qué Elegir según tu Cuarto", desc: "Tabla práctica de temperatura de dormitorio (de 12 °C a 24 °C) vinculada al TOG (4.5, 10.5, 13.5) y gramaje en g/m².", models: ["Pikolin Home Ecolofil 300g", "Pikolin Home Dúo 4 Estaciones"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "que-talla-funda-nordica-elegir-segun-cama", kw: "que medida funda nordica para cama 90 135 150 180", title: "Qué Medida de Funda y Relleno Nórdico Elegir según tu Cama", desc: "Tabla definitiva para camas de 90, 105, 135, 150, 160, 180 y 200 cm y cuándo conviene subir una talla para dormir en pareja.", models: ["Bedsure Funda Nórdica Waffle", "Pikolin Home Ecolofil 300g"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "plumon-vs-pluma-vs-fibra-relleno-nordico", kw: "relleno nordico plumon vs fibra diferencias", title: "Plumón vs Pluma vs Fibra Siliconada: Qué Relleno Aísla Mejor", desc: "Entiende el Fill Power (CUIN), el peso real sobre las piernas, las alergias y el mantenimiento en lavadora de cada relleno.", models: ["Pikolin Home Plumón 90%", "Velfont Nórdico Acarsan"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "como-meter-relleno-nordico-funda-metodo-burrito", kw: "como poner funda nordica facil metodo burrito", title: "Cómo Poner la Funda Nórdica en 1 Minuto (Método Burrito)", desc: "Instrucciones paso a paso del truco del rollo invertido para enfundar incluso nórdicos King de 260×240 cm sin ayuda.", models: ["Bedsure Funda Waffle", "Utopia Bedding Relleno Bafle"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "evitar-relleno-nordico-se-mueva-dentro-funda", kw: "como evitar que se mueva relleno nordico dentro funda", title: "Cómo Evitar que el Relleno Nórdico se Mueva o Haga Bola", desc: "Lazos de esquina, clips magnéticos textiles y elección de medidas exactas para que el edredón nunca quede vacío en los bordes.", models: ["Utopia Bedding Relleno Bafle", "Bedsure Funda Waffle"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "como-lavar-secar-edredon-nordico-lavadora", kw: "como lavar relleno nordico en lavadora", title: "Cómo Lavar y Secar un Relleno Nórdico en Casa sin Apelmazarlo", desc: "Capacidad mínima de tambor (7–10 kg), programa suave y uso de pelotas de tenis o lana en secadora para devolverle el volumen.", models: ["Pikolin Home Ecolofil 300g", "Buffy Cloud Comforter"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "dormir-con-sabana-encimera-o-solo-funda-nordica", kw: "usar sabana encimera con funda nordica o sin", title: "¿Usar Sábana Encimera con Funda Nórdica o Solo Funda Nórdica?", desc: "Ventajas higiénicas, velocidad al hacer la cama y regulación térmica comparando el estilo europeo con el español y americano.", models: ["Burrito Blanco Percal", "Bedsure Funda Waffle"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "metodo-escandinavo-dormir-pareja-dos-edredones", kw: "metodo escandinavo dormir con dos edredones", title: "Método Escandinavo: Dormir en Pareja con Dos Edredones Individuales", desc: "Cómo acabar con los tirones nocturnos y diferencias de calor en pareja eligiendo las medidas exactas de dos rellenos individuales.", models: ["Pikolin Home Ecolofil 150/300g", "Dodo Nórdico Sintético"] },
  { cluster: "edredones-fundas-nordicas-mantas", slug: "diferencia-edredon-nordico-colcha-bouti-acolchado-plumon", kw: "diferencia entre edredon nordico colcha bouti plumon acolchado", title: "Diferencia entre Nórdico, Colcha Bouti, Acolchado y Cubrecama", desc: "Diccionario práctico de ropa de abrigo en España y Latinoamérica (edredón, plumón, acolchado, cobertor, duvé y bouti).", models: ["Reig Martí Bouti Jacquard", "Pikolin Home Ecolofil 300g"] },

  // Cluster 5: Almohadas y Salud Cervical (7)
  { cluster: "almohadas-fundas-descanso", slug: "que-altura-firmeza-almohada-segun-postura-dormir", kw: "que altura y firmeza almohada elegir postura", title: "Qué Altura y Firmeza de Almohada Elegir según tu Postura", desc: "Guía biomecánica para alinear cabeza y columna si duermes de lado, boca arriba, boca abajo o cambias de postura.", models: ["Coop Home Goods Original", "Mash ViscoMash Gel"] },
  { cluster: "almohadas-fundas-descanso", slug: "como-lavar-almohadas-viscoelasticas-latex-fibra-plumas", kw: "como lavar almohadas viscoelasticas fibra latex", title: "Cómo Lavar Almohadas de Fibra, Plumas, Viscoelástica y Látex", desc: "Cuáles pueden entrar en lavadora y cómo limpiar en seco con bicarbonato y espuma suave las viscoelásticas sin destruir el núcleo.", models: ["Mash Allerban Fibra", "Pikolin Home Visco Cervical"] },
  { cluster: "almohadas-fundas-descanso", slug: "cada-cuanto-tiempo-cambiar-almohada-sabanas-protector", kw: "cada cuanto tiempo cambiar de almohada", title: "Cada Cuánto Tiempo Cambiar de Almohada, Sábanas y Protector", desc: "La prueba del doblado para saber si tu almohada ha perdido soporte y vida útil real de cada textil del dormitorio.", models: ["Coop Home Goods Original", "Beckham Hotel Collection Pack 2"] },
  { cluster: "almohadas-fundas-descanso", slug: "viscoelastica-copos-triturada-vs-bloque-solido-almohada", kw: "almohada viscoelastica copos vs bloque solido", title: "Almohada Viscoelástica de Copos vs Bloque Sólido: Cuál Conviene", desc: "Analizamos adaptabilidad, ventilación interna, regulación de altura y soporte cervical entre espuma triturada y núcleo perforado.", models: ["Coop Home Goods Original", "TEMPUR-Original Cervical"] },
  { cluster: "almohadas-fundas-descanso", slug: "como-calcular-peso-manta-pesada-regla-10-por-ciento", kw: "como elegir peso manta pesada regla 10 por ciento", title: "Cómo Calcular el Peso de una Manta Pesada (Regla del 10%)", desc: "Tabla exacta de peso corporal a kilos de manta (5, 7, 9 y 11 kg), beneficios de presión profunda y contraindicaciones médicas.", models: ["YnM Manta Pesada Algodón", "Cura of Sweden Pearl Classic"] },
  { cluster: "almohadas-fundas-descanso", slug: "almohada-larga-matrimonio-vs-dos-almohadas-individuales", kw: "una almohada larga o dos almohadas individuales matrimonio", title: "¿Una Almohada Larga de 150 cm o Dos Almohadas Individuales?", desc: "Por qué dos almohadas independientes mejoran el descanso en pareja, evitan transmisiones de movimiento y facilitan el lavado.", models: ["Beckham Hotel Collection Pack 2", "Mash Allerban"] },
  { cluster: "almohadas-fundas-descanso", slug: "eliminar-acaros-sabanas-almohadas-temperatura", kw: "como eliminar acaros sabanas almohadas colchon", title: "Cómo Eliminar Ácaros de Sábanas, Almohadas y Colchón", desc: "Protocolo eficaz basado en lavado térmico a 60 °C, fundas de barrera física y control de humedad relativa por debajo del 50%.", models: ["Velfont Funda Antichinches", "Mash Allerban"] },

  // Cluster 6: Protectores, Toppers e Higiene del Colchón (7)
  { cluster: "protectores-toppers-colchon", slug: "diferencia-protector-cubrecolchon-funda-integral-topper", kw: "diferencia protector colchon cubrecolchon funda topper", title: "Diferencia entre Protector, Cubrecolchón, Funda Integral y Topper", desc: "Guía clara para no confundir las 4 capas de protección del colchón y saber cuál necesitas según impermeabilidad o firmeza.", models: ["Pikolin Home Protector Tencel", "Zinus Green Tea Topper"] },
  { cluster: "protectores-toppers-colchon", slug: "por-que-dan-calor-protectores-impermeables-pvc-vs-pu", kw: "protector colchon impermeable sin calor pvc vs pu", title: "Por Qué Dan Calor Algunos Protectores Impermeables (PVC vs PU)", desc: "Cómo funcionan las membranas microporosas de poliuretano bajo Tencel o algodón para bloquear líquidos dejando escapar el vapor.", models: ["Pikolin Home Protector Tencel", "Velfont Savia Tencel"] },
  { cluster: "protectores-toppers-colchon", slug: "como-proteger-colchon-contra-chinches-de-cama", kw: "como proteger colchon chinches funda cremallera", title: "Cómo Proteger tu Colchón contra Chinches de Cama con Fundas", desc: "Requisitos técnicos de una funda antichinches certificada (cremallera bloqueable y trama microsellada) para hogares y alquileres.", models: ["Velfont Funda Antichinches", "Linenspa Funda Hermética"] },
  { cluster: "protectores-toppers-colchon", slug: "que-hacer-colchon-nuevo-demasiado-duro-o-blando", kw: "que hacer si el colchon es muy duro topper", title: "Qué Hacer si tu Colchón es Demasiado Duro o Blando", desc: "Cuándo un topper viscoelástico de 5 a 7.5 cm salva un colchón firme y por qué ningún topper repara un colchón hundido.", models: ["Zinus Green Tea Topper", "Linenspa Gel Swirl Topper"] },
  { cluster: "protectores-toppers-colchon", slug: "como-lavar-protector-colchon-impermeable-sin-danar-membrana", kw: "como lavar protector colchon impermeable lavadora", title: "Cómo Lavar un Protector de Colchón Impermeable sin Romperlo", desc: "Temperatura segura, detergente líquido sin lejía ni suavizante y por qué la secadora alta despega la membrana impermeable.", models: ["SafeRest Waterproof", "Velfont Rizo Sanitized"] },
  { cluster: "protectores-toppers-colchon", slug: "lavar-desinfectar-ropa-cama-despues-gripe-infeccion", kw: "como desinfectar sabanas despues de gripe fiebre", title: "Cómo Lavar y Desinfectar Ropa de Cama tras una Gripe o Infección", desc: "Ciclos de higiene térmica, desinfectante textil sin cloro y orden correcto para retirar sábanas sin dispersar partículas.", models: ["Pikolin Home Protector Tencel", "Burrito Blanco Percal"] },
  { cluster: "protectores-toppers-colchon", slug: "como-limpiar-quitar-manchas-amarillas-colchon-orina-sudor", kw: "como limpiar manchas amarillas sudor orina colchon", title: "Cómo Limpiar Manchas Amarillas de Sudor u Orina del Colchón", desc: "Limpieza en seco con bicarbonato, agua oxigenada y jabón neutro sin empapar la espuma viscoelástica ni generar moho.", models: ["SafeRest Waterproof", "Pikolin Home Protector Tencel"] },
];

function buildAllRaw() {
  const all = [];
  for (const x of TOP_RANKINGS) {
    all.push({ ...x, type: "transactional", transactionalSubtype: "top-ranking" });
  }
  for (const x of SINGLE_PRODUCTS) {
    all.push({ ...x, type: "transactional", transactionalSubtype: "single-product" });
  }
  for (const x of PRODUCT_TYPES) {
    all.push({ ...x, type: "transactional", transactionalSubtype: "product-type" });
  }
  for (const x of BRANDS) {
    all.push({ ...x, type: "transactional", transactionalSubtype: "brand" });
  }
  for (const x of VS_COMPARISONS) {
    all.push({ ...x, type: "transactional", transactionalSubtype: "vs-comparison" });
  }
  for (const x of INFORMATIONAL) {
    all.push({ ...x, type: "informational", transactionalSubtype: null });
  }
  return all;
}

const CLUSTERS_ORDER = [
  "sabanas-algodon-hilos",
  "sabanas-bambu-lino-seda",
  "sabanas-invierno-microfibra-tallas",
  "edredones-fundas-nordicas-mantas",
  "almohadas-fundas-descanso",
  "protectores-toppers-colchon",
  "medidas-cuidado-accesorios-cama",
];

// Select 8 non-image transactional + 12 informational pillars for Day-1 wave (total 20 + 8 + 12 = 40)
const DAY1_EXTRA_SLUGS = new Set([
  // 8 key transactional without image (balanced across clusters)
  "burrito-blanco-juego-sabanas-percal-algodon",
  "bedsure-sabanas-100-viscosa-bambu-cooling",
  "cgk-unlimited-sabanas-bolsillo-profundo",
  "pikolin-home-edredon-nordico-duo-4-estaciones",
  "beckham-hotel-collection-almohadas-gel-pack-2",
  "pikolin-home-protector-colchon-impermeable-tencel",
  "zinus-green-tea-topper-viscoelastico",
  "bed-scrunchie-tensor-360-sabana-bajera",
  // 12 Google Trends informational pillars (covering all 7 clusters)
  "guia-medidas-sabanas-espana-usa-latinoamerica",
  "como-medir-altura-colchon-fuelle-sabana-bajera",
  "cuantos-hilos-debe-tener-una-buena-sabana",
  "percal-vs-saten-algodon-diferencias-reales",
  "viscosa-bambu-vs-lyocell-bambu-vs-tencel-eucalipto",
  "sabanas-sudoracion-nocturna-sofocos-menopausia",
  "franela-vs-coralina-sedalina-pirineo-invierno",
  "escala-tog-edredones-nordicos-temperatura-dormitorio",
  "que-talla-funda-nordica-elegir-segun-cama",
  "que-altura-firmeza-almohada-segun-postura-dormir",
  "diferencia-protector-cubrecolchon-funda-integral-topper",
  "como-blanquear-sabanas-amarillas-percarbonato-sin-lejia",
]);

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function buildPlan() {
  const raw = buildAllRaw();

  const day1 = [];
  const vaultPool = [];

  for (const r of raw) {
    const reqImg = IMAGE_SLUGS.has(r.slug);
    const isDay1 = reqImg || DAY1_EXTRA_SLUGS.has(r.slug);
    const entry = {
      type: r.type,
      transactionalSubtype: r.transactionalSubtype,
      cluster: r.cluster,
      slug: r.slug,
      primaryKeyword: r.kw,
      secondaryKeywords: [
        r.kw,
        `${r.models[0]} amazon`.toLowerCase(),
        r.type === "transactional"
          ? `comparativa ${r.cluster.replace(/-/g, " ")}`
          : `guia ${r.cluster.replace(/-/g, " ")}`,
        "espana y latinoamerica",
      ],
      searchIntentSummary:
        r.type === "transactional"
          ? `Intención comercial (${r.transactionalSubtype}): ${r.title}`
          : `Intención informativa tendencia: ${r.title}`,
      title: r.title,
      metaDescription: r.desc,
      amazonBrandsModels: r.models,
      targetWords: r.type === "transactional" ? "1200-1800" : "900-1300",
      minWords: r.type === "transactional" ? 1100 : 850,
      requiresImage: reqImg,
      uniqueVisualBrief: reqImg ? IMAGE_SLUGS.get(r.slug) : null,
      seoStatus: isDay1 ? "indexed" : "vault",
      releaseAt: isDay1 ? LAUNCH_DATE : "",
      status: "pending",
    };

    if (isDay1) day1.push(entry);
    else vaultPool.push(entry);
  }

  // Sort Day-1: 20 with images first, then 8 tx, then 12 info
  day1.sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return a.slug.localeCompare(b.slug);
  });

  // Schedule 160 vault items across 120 days (40/month = 1-2/day) in Round-Robin across clusters,
  // alternating transactional/informational and NEVER assigning same cluster on same date.
  const buckets = new Map(CLUSTERS_ORDER.map((c) => [c, []]));
  // Within each cluster bucket, interleave transactional and informational
  for (const c of CLUSTERS_ORDER) {
    const cTx = vaultPool.filter((v) => v.cluster === c && v.type === "transactional");
    const cInfo = vaultPool.filter((v) => v.cluster === c && v.type === "informational");
    const merged = [];
    let ti = 0;
    let ii = 0;
    while (ti < cTx.length || ii < cInfo.length) {
      if (ti < cTx.length) merged.push(cTx[ti++]);
      if (ti < cTx.length && cTx.length - ti > cInfo.length - ii) merged.push(cTx[ti++]);
      if (ii < cInfo.length) merged.push(cInfo[ii++]);
    }
    buckets.set(c, merged);
  }

  // 120 days: 80 days with 1 article + 40 days with 2 articles = 160 articles (40 per 30 days)
  const scheduledVault = [];
  let cursor = 0;
  for (let dayIdx = 0; dayIdx < 120; dayIdx++) {
    const dateStr = addDays(VAULT_START, dayIdx);
    const quota = dayIdx % 3 === 1 ? 2 : 1; // exactly 40 days get 2, 80 days get 1 => 160 total
    const usedClustersToday = new Set();

    for (let slot = 0; slot < quota; slot++) {
      let picked = null;
      for (let attempt = 0; attempt < CLUSTERS_ORDER.length; attempt++) {
        const c = CLUSTERS_ORDER[(cursor + attempt) % CLUSTERS_ORDER.length];
        const arr = buckets.get(c);
        if (arr.length > 0 && !usedClustersToday.has(c)) {
          picked = arr.shift();
          usedClustersToday.add(c);
          cursor = (cursor + attempt + 1) % CLUSTERS_ORDER.length;
          break;
        }
      }
      if (!picked) {
        // Fallback: pick from largest remaining bucket not used today
        const sorted = [...buckets.entries()]
          .filter(([c, arr]) => arr.length > 0 && !usedClustersToday.has(c))
          .sort((a, b) => b[1].length - a[1].length);
        if (sorted.length > 0) {
          picked = sorted[0][1].shift();
          usedClustersToday.add(sorted[0][0]);
        }
      }
      if (picked) {
        picked.releaseAt = dateStr;
        scheduledVault.push(picked);
      }
    }
  }

  const finalPlan = [...day1, ...scheduledVault].map((item, idx) => ({
    id: idx + 1,
    ...item,
    relatedClusterSlugs: [],
  }));

  // Assign 4 safe relatedClusterSlugs per item (STRICT: target.releaseAt <= item.releaseAt)
  for (const item of finalPlan) {
    const sameClusterEarlier = finalPlan.filter(
      (o) => o.slug !== item.slug && o.cluster === item.cluster && o.releaseAt <= item.releaseAt
    );
    const otherEarlier = finalPlan.filter(
      (o) => o.slug !== item.slug && o.cluster !== item.cluster && o.releaseAt <= item.releaseAt
    );

    const picks = [];
    // Prefer same-cluster pillars & earlier siblings first
    for (const cand of sameClusterEarlier) {
      if (picks.length >= 3) break;
      picks.push(cand.slug);
    }
    for (const cand of otherEarlier) {
      if (picks.length >= 4) break;
      if (!picks.includes(cand.slug)) picks.push(cand.slug);
    }
    item.relatedClusterSlugs = picks.slice(0, 4);
  }

  const outPath = path.join(process.cwd(), "data", "seo-plan.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const lines = finalPlan.map((o) => "  " + JSON.stringify(o));
  fs.writeFileSync(outPath, "[\n" + lines.join(",\n") + "\n]\n", "utf8");
  console.log(`Generated ${finalPlan.length} entries in data/seo-plan.json`);
}

buildPlan();
