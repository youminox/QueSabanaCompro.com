export type SizeStandardRegion = "ES" | "US" | "LATAM" | "CUSTOM";
export type ThermalProfile = "caluroso" | "equilibrado" | "friolero" | "piel-sensible";

export interface MattressPreset {
  id: string;
  region: Exclude<SizeStandardRegion, "CUSTOM">;
  label: string;
  sublabel: string;
  widthCm: number;
  lengthCm: number;
  defaultHeightCm: number;
  esEquivalent: string;
  usEquivalent: string;
  latamEquivalent: string;
}

export const MATTRESS_PRESETS: MattressPreset[] = [
  // ESPAÑA (cm)
  {
    id: "es-90-190",
    region: "ES",
    label: "Cama 90 × 190 cm",
    sublabel: "Individual estándar España",
    widthCm: 90,
    lengthCm: 190,
    defaultHeightCm: 24,
    esEquivalent: "Cama de 90 (90×190 / 90×200)",
    usEquivalent: "Más estrecha que Twin (99×190)",
    latamEquivalent: "1 Plaza (90×190 cm)",
  },
  {
    id: "es-105-190",
    region: "ES",
    label: "Cama 105 × 190 cm",
    sublabel: "Individual amplia / Juvenil",
    widthCm: 105,
    lengthCm: 190,
    defaultHeightCm: 26,
    esEquivalent: "Cama de 105 (105×190 / 105×200)",
    usEquivalent: "Entre Twin (99) y Full (137)",
    latamEquivalent: "1.5 Plazas (105×190 cm)",
  },
  {
    id: "es-135-190",
    region: "ES",
    label: "Cama 135 × 190 cm",
    sublabel: "Matrimonio clásica España",
    widthCm: 135,
    lengthCm: 190,
    defaultHeightCm: 28,
    esEquivalent: "Cama de 135 (135×190 / 135×200)",
    usEquivalent: "Casi idéntica a Full / Double (137×190)",
    latamEquivalent: "2 Plazas / Matrimonial (135–140×190)",
  },
  {
    id: "es-150-200",
    region: "ES",
    label: "Cama 150 × 200 cm",
    sublabel: "Queen España / Matrimonio actual",
    widthCm: 150,
    lengthCm: 200,
    defaultHeightCm: 30,
    esEquivalent: "Cama de 150 (150×190 / 150×200)",
    usEquivalent: "Equivalente práctico a Queen USA (152×203)",
    latamEquivalent: "Queen (150–160×200 cm)",
  },
  {
    id: "es-160-200",
    region: "ES",
    label: "Cama 160 × 200 cm",
    sublabel: "Queen Europeo / IKEA 160",
    widthCm: 160,
    lengthCm: 200,
    defaultHeightCm: 30,
    esEquivalent: "Cama de 160 (160×200)",
    usEquivalent: "8 cm más ancha que Queen USA (152×203)",
    latamEquivalent: "Queen Grande (160×200 cm)",
  },
  {
    id: "es-180-200",
    region: "ES",
    label: "Cama 180 × 200 cm",
    sublabel: "King Size Europa",
    widthCm: 180,
    lengthCm: 200,
    defaultHeightCm: 32,
    esEquivalent: "Cama de 180 (180×200)",
    usEquivalent: "13 cm más estrecha que King USA (193×203)",
    latamEquivalent: "King Estándar (180×200 cm)",
  },
  {
    id: "es-200-200",
    region: "ES",
    label: "Cama 200 × 200 cm",
    sublabel: "Super King / Emperor",
    widthCm: 200,
    lengthCm: 200,
    defaultHeightCm: 34,
    esEquivalent: "Cama de 200 (200×200)",
    usEquivalent: "7 cm más ancha que King USA (193×203)",
    latamEquivalent: "King 2×2 / Super King (200×200)",
  },
  // USA / INTERNACIONAL
  {
    id: "us-twin",
    region: "US",
    label: "Twin (99 × 190 cm)",
    sublabel: "38 × 75 pulgadas",
    widthCm: 99,
    lengthCm: 190,
    defaultHeightCm: 25,
    esEquivalent: "Entre cama 90 y 105 (pide 105 si compras en ES)",
    usEquivalent: "Twin (38\" × 75\")",
    latamEquivalent: "Individual / 1.5 Plazas estrecha",
  },
  {
    id: "us-twin-xl",
    region: "US",
    label: "Twin XL (99 × 203 cm)",
    sublabel: "38 × 80 in · Mitad Split King",
    widthCm: 99,
    lengthCm: 203,
    defaultHeightCm: 28,
    esEquivalent: "Cama 105×200 (ojo al largo 203 cm)",
    usEquivalent: "Twin XL (38\" × 80\")",
    latamEquivalent: "1.5 Plazas Extra Larga",
  },
  {
    id: "us-full",
    region: "US",
    label: "Full / Double (137 × 190 cm)",
    sublabel: "54 × 75 pulgadas",
    widthCm: 137,
    lengthCm: 190,
    defaultHeightCm: 28,
    esEquivalent: "Cama de 135×190 (compatibles al 98%)",
    usEquivalent: "Full / Double (54\" × 75\")",
    latamEquivalent: "Matrimonial / 2 Plazas",
  },
  {
    id: "us-queen",
    region: "US",
    label: "Queen USA (152 × 203 cm)",
    sublabel: "60 × 80 pulgadas",
    widthCm: 152,
    lengthCm: 203,
    defaultHeightCm: 32,
    esEquivalent: "Cama 150×200 (evita 150×190: queda corta)",
    usEquivalent: "Queen (60\" × 80\")",
    latamEquivalent: "Queen Size (150–160×200)",
  },
  {
    id: "us-king",
    region: "US",
    label: "King USA / Eastern King (193 × 203 cm)",
    sublabel: "76 × 80 pulgadas",
    widthCm: 193,
    lengthCm: 203,
    defaultHeightCm: 34,
    esEquivalent: "Cama 200×200 (la de 180 NO entra)",
    usEquivalent: "King / Eastern King (76\" × 80\")",
    latamEquivalent: "King 2×2 (200×200 cm)",
  },
  {
    id: "us-cal-king",
    region: "US",
    label: "California King (183 × 213 cm)",
    sublabel: "72 × 84 in · Extra larga",
    widthCm: 183,
    lengthCm: 213,
    defaultHeightCm: 34,
    esEquivalent: "Sin equivalente estándar en ES (largo 213 cm)",
    usEquivalent: "California King (72\" × 84\")",
    latamEquivalent: "King Extra Largo (pide talla Cal King exacta)",
  },
  // LATINOAMÉRICA
  {
    id: "latam-1p",
    region: "LATAM",
    label: "1 Plaza (90 × 190 cm)",
    sublabel: "Perú, Chile, Argentina, Colombia",
    widthCm: 90,
    lengthCm: 190,
    defaultHeightCm: 24,
    esEquivalent: "Cama de 90×190 cm",
    usEquivalent: "Twin (queda 9 cm holgada de ancho)",
    latamEquivalent: "1 Plaza / Sencilla",
  },
  {
    id: "latam-15p",
    region: "LATAM",
    label: "1.5 Plazas (105 × 190 cm)",
    sublabel: "Semidoble / Individual amplia",
    widthCm: 105,
    lengthCm: 190,
    defaultHeightCm: 26,
    esEquivalent: "Cama de 105×190 cm",
    usEquivalent: "Twin queda justa; Full queda ancha",
    latamEquivalent: "1.5 Plazas (105×190 / 105×200)",
  },
  {
    id: "latam-2p",
    region: "LATAM",
    label: "2 Plazas / Matrimonial (140 × 190 cm)",
    sublabel: "Estándar México, Perú, Colombia, Arg.",
    widthCm: 140,
    lengthCm: 190,
    defaultHeightCm: 28,
    esEquivalent: "Cama 135/140×190 cm",
    usEquivalent: "Full / Double (137×190 cm)",
    latamEquivalent: "2 Plazas / Doble / Matrimonial",
  },
  {
    id: "latam-queen",
    region: "LATAM",
    label: "Queen Latam (160 × 200 cm)",
    sublabel: "Queen estándar Cono Sur y Andino",
    widthCm: 160,
    lengthCm: 200,
    defaultHeightCm: 32,
    esEquivalent: "Cama de 160×200 cm",
    usEquivalent: "8 cm más ancha que Queen USA (152×203)",
    latamEquivalent: "Queen (160×200 cm)",
  },
  {
    id: "latam-king",
    region: "LATAM",
    label: "King 2×2 Latam (200 × 200 cm)",
    sublabel: "King Size cuadrada",
    widthCm: 200,
    lengthCm: 200,
    defaultHeightCm: 34,
    esEquivalent: "Cama de 200×200 cm",
    usEquivalent: "King USA (193×203) entra justa en elástico",
    latamEquivalent: "King Size 2×2 / Super King",
  },
];

export interface SheetSizeCalculation {
  fittedSheetSize: string;
  minPocketDepthCm: number;
  pocketCategory: "estandar" | "profundo" | "extra-profundo";
  pocketLabel: string;
  pocketAdvice: string;
  flatSheetWidthCm: number;
  flatSheetLengthCm: number;
  flatSheetRecommendation: string;
  duvetSizeES: string;
  duvetSizeUS: string;
  pillowRecommendation: string;
  crossBorderAlert: string;
  fabricTitle: string;
  fabricReason: string;
  recommendedQueryES: string;
  recommendedQueryUS: string;
  recommendedModelName: string;
  relatedGuideSlugs: string[];
}

export function calculateSheetRecommendation(params: {
  widthCm: number;
  lengthCm: number;
  heightCm: number;
  thermalProfile: ThermalProfile;
}): SheetSizeCalculation {
  const { widthCm, lengthCm, heightCm, thermalProfile } = params;

  // Pocket depth = mattress + topper height + 6 cm tuck margin underneath
  const minPocketDepthCm = Math.max(25, Math.ceil((heightCm + 6) / 2) * 2);

  let pocketCategory: SheetSizeCalculation["pocketCategory"] = "estandar";
  let pocketLabel = "Bolsillo Estándar (28–30 cm)";
  let pocketAdvice =
    "Tu colchón entra sin tensión en sábanas bajeras estándar con fuelle de 28 a 30 cm.";

  if (heightCm >= 29 && heightCm <= 36) {
    pocketCategory = "profundo";
    pocketLabel = `Bolsillo Profundo / Deep Pocket (${Math.max(36, minPocketDepthCm)}–40 cm)`;
    pocketAdvice =
      "Las bajeras baratas de 28 cm se soltarán por las esquinas. Busca expresamente «bolsillo profundo / deep pocket» de 38–40 cm.";
  } else if (heightCm > 36) {
    pocketCategory = "extra-profundo";
    pocketLabel = `Bolsillo Extra Profundo (${Math.max(42, minPocketDepthCm)}–48 cm) + Tensores`;
    pocketAdvice =
      "Colchón muy alto o con topper grueso: exige bajera Extra Deep Pocket (42–48 cm) y conviene añadir un tensor perimetral 360° tipo Bed Scrunchie.";
  }

  // Flat sheet overhang: at least 35 cm per side, or heightCm + 14 cm for tall mattresses
  const overhangSide = Math.max(35, heightCm + 14);
  const flatSheetWidthCm = Math.round((widthCm + overhangSide * 2) / 5) * 5;
  const flatSheetLengthCm = Math.round((lengthCm + heightCm + 40) / 5) * 5;

  // Standard Spanish label & Duvet sizes
  let fittedSheetSize = `${widthCm} × ${lengthCm} cm`;
  let duvetSizeES = "240 × 220 cm (Cama 150/160)";
  let duvetSizeUS = "Queen (228 × 228 cm / 90\"×90\")";
  let pillowRecommendation = "2 almohadas de 70 o 75 cm (o 1 larga de 150 cm)";
  let crossBorderAlert =
    "Comprueba siempre los centímetros exactos en la ficha: una talla Queen de Amazon.com mide 152×203 cm, mientras en España la cama de 150 puede medir 190 o 200 cm de largo.";

  if (widthCm <= 95) {
    fittedSheetSize = `90 × ${lengthCm >= 198 ? 200 : 190} cm`;
    duvetSizeES = heightCm >= 30 ? "180 × 220 cm (talla extra por colchón alto)" : "150 × 220 cm (Cama 90)";
    duvetSizeUS = "Twin / Twin XL (173 × 223 cm)";
    pillowRecommendation = "1 almohada individual de 70, 75 o 90 cm";
    crossBorderAlert =
      "Ojo: una sábana Twin de Amazon.com mide 99 cm de ancho (9 cm más ancha que una cama de 90 cm española o 1 Plaza Latam).";
  } else if (widthCm <= 115) {
    fittedSheetSize = `105 × ${lengthCm >= 198 ? 200 : 190} cm`;
    duvetSizeES = "180 × 220 cm (Cama 105)";
    duvetSizeUS = "Twin XL (justa) o Full (holgada)";
    pillowRecommendation = "1 almohada de 90 o 105 cm (o 2 de 50×70 cm)";
    crossBorderAlert =
      "La cama de 105 cm (1.5 Plazas) no tiene equivalente exacto en EE. UU.: el Twin USA mide 99 cm y queda tirante en colchones de más de 26 cm.";
  } else if (widthCm <= 144) {
    fittedSheetSize = `${widthCm >= 138 ? 140 : 135} × ${lengthCm >= 198 ? 200 : 190} cm`;
    duvetSizeES = heightCm >= 32 ? "240 × 220 cm (para cubrir el lateral alto)" : "220 × 220 cm (Cama 135/140)";
    duvetSizeUS = "Full / Double (208 × 218 cm)";
    pillowRecommendation = "2 almohadas de 70 cm (o 1 de 135 cm)";
    crossBorderAlert =
      "Buena noticia: 135/140×190 cm coincide prácticamente al milímetro con Full/Double (137×190 cm) en Amazon.com.";
  } else if (widthCm <= 156) {
    fittedSheetSize = `150 × ${lengthCm >= 198 ? 200 : 190} cm (o Queen 152×203)`;
    duvetSizeES = heightCm >= 32 ? "260 × 240 cm (mayor caída en pareja)" : "240 × 220 cm (Cama 150)";
    duvetSizeUS = "Queen (228 × 228 cm)";
    pillowRecommendation = "2 almohadas de 70 o 75 cm (talla Queen 50×75 cm)";
    crossBorderAlert =
      "Si tu colchón mide 150×200 cm, una sábana Queen USA (152×203 cm) encaja genial. Evita bajeras españolas limitadas a 190 cm de largo.";
  } else if (widthCm <= 170) {
    fittedSheetSize = `160 × 200 cm (Queen Europeo / Latam)`;
    duvetSizeES = "240 × 220 cm o 260 × 240 cm (recomendado para 2 personas)";
    duvetSizeUS = "Queen USA (152 cm) queda estrecha; revisa 160×200 exacto";
    pillowRecommendation = "2 almohadas de 75 o 80 cm";
    crossBorderAlert =
      "¡Error muy común! Una cama Queen europea/Latam de 160×200 cm es 8 cm más ancha que una Queen USA (152×203 cm): no compres bajeras USA de 60 pulgadas si tu colchón supera 30 cm de alto.";
  } else if (widthCm <= 188) {
    fittedSheetSize = lengthCm >= 208 ? "California King (183 × 213 cm)" : "180 × 200 cm (King Europa)";
    duvetSizeES = "260 × 240 cm (Cama 180)";
    duvetSizeUS = lengthCm >= 208 ? "California King" : "King USA (193×203 queda 13 cm holgada)";
    pillowRecommendation = "2 almohadas de 80 o 90 cm (talla King 50×90 cm)";
    crossBorderAlert =
      "La cama King europea mide 180×200 cm, mientras la King USA mide 193×203 cm. En Amazon.es busca 180×200; en Amazon.com verifica si necesitas tensores si usas King USA.";
  } else {
    fittedSheetSize = "200 × 200 cm (King 2×2 / Super King)";
    duvetSizeES = "260 × 240 cm o 280 × 240 cm (Super King)";
    duvetSizeUS = "King / Eastern King (193×203, elige bolsillo profundo elástico)";
    pillowRecommendation = "2 almohadas King de 90 cm (50×90 cm)";
    crossBorderAlert =
      "En camas 200×200 cm (King 2×2), prioriza fundas nórdicas de 260×240 o 280×240 cm para no quedar destapado en pareja.";
  }

  let fabricTitle = "Percal 100% Algodón (200–300 Hilos) o Satén 400 Hilos";
  let fabricReason =
    "Equilibrio ideal entre transpirabilidad, resistencia a lavados semanales y suavidad durante todo el año.";
  let recommendedQueryES =
    pocketCategory !== "estandar"
      ? "California Design Den sabanas algodon 400 hilos bolsillo profundo"
      : "Burrito Blanco juego sabanas algodon percal";
  let recommendedQueryUS = "California Design Den 400 thread count cotton sheets deep pocket";
  let recommendedModelName = "California Design Den Satén 400 Hilos 100% Algodón";
  let relatedGuideSlugs = [
    "mejores-juegos-de-sabanas-calidad-precio",
    "guia-medidas-sabanas-espana-usa-latinoamerica",
    "como-medir-altura-colchon-fuelle-sabana-bajera",
  ];

  if (thermalProfile === "caluroso") {
    fabricTitle = "Viscosa / Lyocell de Bambú o Tencel de Eucalipto";
    fabricReason =
      "Disipan el calor corporal y evacúan hasta un 50% más de humedad que el algodón convencional sin pegarse a la piel.";
    recommendedQueryES = "Bedsure sabanas 100 bambu frescas verano bolsillo profundo";
    recommendedQueryUS = "Sijo AiryWeight eucalyptus Tencel cooling sheet set";
    recommendedModelName = "Bedsure 100% Bambú Cooling / Sijo AiryWeight Tencel";
    relatedGuideSlugs = [
      "mejores-sabanas-frescas-verano-personas-calurosas",
      "sabanas-bambu-100-viscosa-lyocell",
      "sabanas-sudoracion-nocturna-sofocos-menopausia",
    ];
  } else if (thermalProfile === "friolero") {
    fabricTitle = "Franela 100% Algodón (160–180 GSM) o Satén Peinado 400–600 Hilos";
    fabricReason =
      "Retienen el calor corporal al instante sin sensación fría al entrar en la cama y sin el sudor excesivo del poliéster barato.";
    recommendedQueryES = "Burrito Blanco sabanas franela 100 algodon invierno";
    recommendedQueryUS = "Bedsure heavy cotton flannel sheets deep pocket";
    recommendedModelName = "Burrito Blanco Franela 100% Algodón / Bedsure Franela 170 GSM";
    relatedGuideSlugs = [
      "mejores-sabanas-invierno-franela-coralina",
      "franela-vs-coralina-sedalina-pirineo-invierno",
      "escala-tog-edredones-nordicos-temperatura-dormitorio",
    ];
  } else if (thermalProfile === "piel-sensible") {
    fabricTitle = "Algodón Orgánico GOTS o Tencel Lyocell Certificado OEKO-TEX";
    fabricReason =
      "Fibras lisas sin blanqueantes agresivos ni resinas antiarrugas que reducen la fricción en dermatitis, rosácea y alergias.";
    recommendedQueryES = "Lane Linen sabanas algodon organico GOTS OEKO-TEX";
    recommendedQueryUS = "Lane Linen 100 organic cotton percale GOTS sheet set";
    recommendedModelName = "Lane Linen Percal Orgánico GOTS + Protector Velfont Savia Tencel";
    relatedGuideSlugs = [
      "mejores-sabanas-algodon-percal-saten",
      "ropa-cama-piel-atopica-dermatitis-sensible",
      "eliminar-acaros-sabanas-almohadas-temperatura",
    ];
  }

  return {
    fittedSheetSize,
    minPocketDepthCm,
    pocketCategory,
    pocketLabel,
    pocketAdvice,
    flatSheetWidthCm,
    flatSheetLengthCm,
    flatSheetRecommendation: `${flatSheetWidthCm} × ${flatSheetLengthCm} cm (caída lateral de ${overhangSide} cm por lado)`,
    duvetSizeES,
    duvetSizeUS,
    pillowRecommendation,
    crossBorderAlert,
    fabricTitle,
    fabricReason,
    recommendedQueryES,
    recommendedQueryUS,
    recommendedModelName,
    relatedGuideSlugs,
  };
}
