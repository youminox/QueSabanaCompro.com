import type { Metadata } from "next";
import Link from "next/link";
import JunoHero from "@/components/JunoHero";
import SheetSizeSelector from "@/components/SheetSizeSelector";
import JunoScrollStory from "@/components/JunoScrollStory";
import JunoFabricTrio from "@/components/JunoFabricTrio";
import AmazonButton from "@/components/AmazonButton";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_DOMAIN} — Selector de Medidas de Sábanas, Tejidos y Comparativas`,
  },
  description:
    "Calcula la medida exacta de tus sábanas según el ancho, largo y altura de tu colchón (90 a 200 cm, Queen, King). Comparativas de algodón percal, satén, bambú, Tencel, lino, edredones, almohadas y protectores.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — ¿Qué Sábana Compro? Medidas Exactas y Comparativas`,
    description:
      "Selector interactivo de medidas de sábanas y fuelle de colchón + análisis reales de algodón, bambú, lino, satén, edredones, almohadas y protectores en Amazon.",
  },
  robots: { index: true, follow: true },
};

const HOME_FAQS = [
  {
    q: "¿Cómo sé qué altura de fuelle necesita mi sábana bajera?",
    a: "Mide el grosor total de tu colchón (incluyendo el topper o cubrecolchón acolchado si usas uno) y súmale entre 6 y 7 cm para que la goma elástica remeta firme debajo de la base. Si tu colchón mide más de 29 cm de alto, busca bajeras con bolsillo profundo (Deep Pocket) de 35 a 45 cm.",
  },
  {
    q: "¿Una sábana Queen de Amazon.com sirve para una cama de 150 cm en España?",
    a: "La talla Queen estadounidense mide 152 × 203 cm, por lo que encaja muy bien en camas de 150 × 200 cm españolas. Sin embargo, si tu cama de 150 mide 190 cm de largo sobrará un poco en las esquinas, y si tienes una cama Queen europea/Latam de 160 × 200 cm, la bajera Queen USA de 152 cm quedará demasiado tirante.",
  },
  {
    q: "¿Cuántos hilos debe tener una buena sábana de algodón sin dar calor?",
    a: "El punto dulce real en algodón 100% de fibra larga está entre 200 y 400 hilos: un percal de 200–300 hilos ofrece frescura mate y crujiente ideal para verano, mientras que un satén de 300–400 hilos aporta caída sedosa sin perder transpirabilidad. Desconfía de etiquetas de «1500 o 1800 hilos» en microfibra sintética.",
  },
  {
    q: "¿Qué tejido conviene más si sudo mucho por la noche?",
    a: "El Tencel Lyocell de eucalipto y el 100% bambú (viscosa o lyocell) lideran la evacuación de humedad y el tacto frío inicial, seguidos de cerca por el lino europeo lavado y el algodón percal de 200 hilos. Evita la microfibra de poliéster en meses cálidos porque retiene calor corporal.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: Home visual gallery ONLY displays transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const heroPhoto = photoComparisons[0]?.image || null;

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/buscador/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.publicName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. JUNO (protein-iced-tea) HERO */}
      <JunoHero publishedCount={published.length} featuredPhotoUrl={heroPhoto} />

      {/* 2. INTERACTIVE BED SHEET & MATTRESS POCKET SELECTOR */}
      <SheetSizeSelector publishedSlugs={publishedSlugs} embedded />

      {/* 3. MANDATORY HOME PHOTO GALLERY — Exclusively the 20 Transactional Articles with Real WebP < 100 KB Photos */}
      {photoComparisons.length > 0 && (
        <section
          id="analisis-destacados"
          className="scroll-mt-20 border-y border-[#e4cfc0] bg-white py-16 sm:py-20"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4" data-reveal="">
              <div className="max-w-2xl">
                <span className="eyebrow">Selección Fotográfica Editorial</span>
                <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-[#382216] sm:text-4xl">
                  Rankings, comparativas y modelos estrella en Amazon
                </h2>
                <p className="mt-2 text-sm text-[#6b5040]">
                  Nuestras {photoComparisons.length} comparativas comerciales pilares con análisis
                  real de composición, número de hilos, profundidad de fuelle y enlaces
                  geolocalizados a Amazon España y USA/Latinoamérica.
                </p>
              </div>
              <Link href="/guias/" className="btn-pill btn-peach-outline text-xs">
                Ver índice completo ({published.length}) →
              </Link>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal=""
                  className="linen-card spot group flex flex-col overflow-hidden"
                >
                  {art.image && (
                    <div className="aspect-[3/2] w-full overflow-hidden bg-[#f2dfd2]">
                      <img
                        src={art.image}
                        alt={art.imageAlt || art.title}
                        width={art.imageWidth || 840}
                        height={art.imageHeight || 560}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="inline-block rounded-full bg-[#eed0bc]/70 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4e3222]">
                        {art.transactionalSubtype
                          ? SUBTYPE_LABELS[art.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <h3 className="mt-2 font-display text-base font-extrabold leading-snug text-[#382216] group-hover:text-[#b96d44] transition-colors">
                        {art.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6b5040]">
                        {art.metaDescription}
                      </p>
                    </div>
                    <span className="mt-3.5 inline-flex items-center text-xs font-extrabold text-[#4e3222] group-hover:text-[#b96d44]">
                      Ver análisis completo →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. JUNO CURVED MARQUEE + WHITE S-CURVE SCROLL STORYTELLING */}
      <JunoScrollStory />

      {/* 5. JUNO 3-FABRIC SHOWCASE ("¿Cuál es tu tejido ideal?") */}
      <JunoFabricTrio />

      {/* 6. 7 SEMANTIC CLUSTERS DIRECTORY */}
      <section className="border-y border-[#e4cfc0] bg-white py-16">
        <div className="wrap">
          <div className="max-w-2xl" data-reveal="">
            <span className="eyebrow">Arquitectura por Categorías</span>
            <h2 className="mt-2 font-display text-3xl font-black text-[#382216] sm:text-4xl">
              Explora los 7 pilares de ropa de cama y descanso
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                data-reveal=""
                className="linen-card spot group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-2xl">{c.icon}</span>
                    <span className="rounded-full bg-[#faf2ec] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#765a49]">
                      {countByCluster.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#382216] group-hover:text-[#b96d44] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6b5040]">{c.description}</p>
                </div>
                <p className="mt-4 border-t border-[#f1e4da] pt-3 font-mono text-[10px] font-bold text-[#8a6a58]">
                  {c.badge}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FEATURED AMAZON BESTSELLERS (Direct Affiliate Conversion Block) */}
      <section className="bg-[#faf2ec] py-16">
        <div className="wrap">
          <div className="max-w-2xl" data-reveal="">
            <span className="eyebrow">Catálogo Real Verificado en Amazon</span>
            <h2 className="mt-2 font-display text-3xl font-black text-[#382216] sm:text-4xl">
              Básicos superventas para renovar tu dormitorio
            </h2>
            <p className="mt-2 text-sm text-[#6b5040]">
              Detectamos automáticamente si compras desde España (`amazon.es`) o USA/Latinoamérica
              (`amazon.com`).
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_AMAZON_CATALOG.map((item) => (
              <div
                key={item.id}
                data-reveal=""
                className="linen-card spot flex flex-col justify-between p-5"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#eed0bc]/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4e3222]">
                    {item.badge}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#382216]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#664b3b]">{item.subtitle}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px] text-[#765a49]">
                    <span className="rounded-full bg-[#faf2ec] px-2.5 py-0.5">{item.fabric}</span>
                    <span className="rounded-full bg-[#faf2ec] px-2.5 py-0.5">
                      {item.pocketDepth}
                    </span>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1e4da] pt-4">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    label="Ver en Amazon"
                    compact
                    showRegionToggle={false}
                  />
                  {item.articleSlug && publishedSlugs.includes(item.articleSlug) && (
                    <Link
                      href={`/${item.articleSlug}/`}
                      className="text-xs font-bold text-[#4e3222] underline hover:text-[#b96d44]"
                    >
                      Análisis →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TRENDING INFORMATIONAL GUIDES (Google Trends) */}
      {featuredInfo.length > 0 && (
        <section className="border-t border-[#e4cfc0] bg-white py-16">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4" data-reveal="">
              <div>
                <span className="eyebrow">Guías Prácticas de Tendencia</span>
                <h2 className="mt-2 font-display text-3xl font-black text-[#382216] sm:text-4xl">
                  Medidas, hilos, lavado y conservación textil
                </h2>
              </div>
              <Link href="/guias/" className="text-xs font-extrabold text-[#4e3222] hover:underline">
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfo.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal=""
                  className="linen-card spot flex flex-col justify-between p-5"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4b6b50]">
                      Guía Textil · {art.readTime}
                    </span>
                    <h3 className="mt-2 font-display text-base font-extrabold leading-snug text-[#382216]">
                      {art.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-[#6b5040]">
                      {art.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-bold text-[#b96d44]">Leer guía →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. HOME FAQs */}
      <section className="bg-[#faf2ec] py-16">
        <div className="wrap max-w-4xl">
          <div className="text-center" data-reveal="">
            <span className="eyebrow">Dudas Frecuentes</span>
            <h2 className="mt-2 font-display text-3xl font-black text-[#382216]">
              Preguntas clave antes de comprar sábanas
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-[#e3cbb9] bg-white p-5 open:border-[#4e3222]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-extrabold text-[#382216]">
                  <span>{f.q}</span>
                  <span className="font-mono text-sm text-[#b96d44] group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-[#f1e4da] pt-3 text-sm leading-relaxed text-[#5c4233]">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
