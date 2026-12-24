import Link from "next/link";
import {
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonProductCard from "@/components/AmazonProductCard";

function slugifyHeading(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `seccion-${idx + 1}`;
}

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-[#e3cbb9] bg-white shadow-xs">
      <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
        {table.caption && (
          <caption className="border-b border-[#e3cbb9] bg-[#faf2ec] px-4 py-2.5 text-left font-mono text-[11px] font-bold uppercase tracking-wider text-[#6e5241]">
            {table.caption}
          </caption>
        )}
        <thead>
          <tr className="bg-[#4e3222] text-white">
            {table.headers.map((h) => (
              <th key={h} className="px-4 py-3 font-display text-xs font-bold tracking-wide">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#efe0d5]">
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-[#fcf8f5]"}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-4 py-3 leading-snug ${
                    cIdx === 0 ? "font-bold text-[#382216]" : "text-[#4f382b]"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const hasPhoto = Boolean(
    article.type === "transactional" && article.requiresImage && article.image
  );

  const tocItems: { id: string; heading: string }[] = [];
  if (article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", heading: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0 && article.type === "transactional") {
    tocItems.push({
      id: "modelos-analizados",
      heading:
        article.transactionalSubtype === "single-product"
          ? "Ficha técnica y alternativas en Amazon"
          : "Modelos recomendados y análisis individual",
    });
  }
  article.sections.forEach((sec, idx) => {
    const secId = sec.id || slugifyHeading(sec.heading, idx);
    if ((sec.level ?? 2) === 2) {
      tocItems.push({ id: secId, heading: sec.heading });
    }
  });
  if (article.buyersGuide) {
    tocItems.push({ id: "guia-de-compra", heading: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "preguntas-frecuentes", heading: "Preguntas frecuentes" });
  }

  // Clean JSON-LD: BreadcrumbList + Article + ItemList on multi-product comparisons (NO fake AggregateRating or spam FAQPage)
  const jsonLdGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.name,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: cluster ? 3 : 2,
          name: article.title,
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      mainEntityOfPage: canonicalUrl,
      inLanguage: "es",
      datePublished: article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      ...(hasPhoto && article.image ? { image: `${SITE_URL}${article.image}` } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: LEGAL_OWNER.publicName,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
  ];

  if (article.type === "transactional" && article.products && article.products.length >= 2) {
    jsonLdGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListElement: article.products.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLdGraph }),
        }}
      />

      {/* Header Band — Dual Variant (With Real WebP Photo vs Clean Warm Editorial Header) */}
      <section className="juno-stage border-b border-[#e2c2ad] py-10 sm:py-14">
        <div className="wrap relative z-10">
          <nav
            aria-label="Migas de pan"
            className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#6f503f]"
          >
            <Link href="/" className="hover:text-[#382216] transition-colors">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link
                  href={`/categoria/${cluster.id}/`}
                  className="hover:text-[#382216] transition-colors"
                >
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="line-clamp-1 font-bold text-[#382216]">{article.title}</span>
          </nav>

          <div
            className={`mt-5 grid items-center gap-8 ${
              hasPhoto ? "lg:grid-cols-12" : "max-w-4xl"
            }`}
          >
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                {cluster && (
                  <Link
                    href={`/categoria/${cluster.id}/`}
                    className="rounded-full bg-[#4e3222] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white"
                  >
                    {cluster.icon} {cluster.shortName}
                  </Link>
                )}
                {article.transactionalSubtype ? (
                  <span className="rounded-full bg-white/85 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#4e3222]">
                    {SUBTYPE_LABELS[article.transactionalSubtype]}
                  </span>
                ) : (
                  <span className="rounded-full bg-white/85 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#4b6b50]">
                    Guía Textil &amp; Cuidado
                  </span>
                )}
                {!isPublished && (
                  <span className="rounded-full border border-[#4e3222]/30 bg-white/70 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#4e3222]">
                    Programado · {article.releaseAt}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#382216] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                {article.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#5f4333]">
                <span>
                  Equipo editorial ·{" "}
                  <Link
                    href="/carlos-eden-lingan-borja/"
                    className="font-bold text-[#382216] underline decoration-[#4e3222]/40 underline-offset-2 hover:text-[#b96d44]"
                  >
                    Carlos Eden Lingan Borja
                  </Link>
                </span>
                <span>·</span>
                <time dateTime={article.releaseAt}>Actualizado: {article.releaseAt}</time>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>

              {/* Technical Textile Spec Strip (especially crisp on no-photo variant) */}
              {article.fabricSpecBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.fabricSpecBadge.fabric && (
                    <span className="rounded-xl bg-white/80 px-3 py-1.5 text-xs font-bold text-[#382216]">
                      🧵 {article.fabricSpecBadge.fabric}
                    </span>
                  )}
                  {article.fabricSpecBadge.threadOrGsm && (
                    <span className="rounded-xl bg-white/80 px-3 py-1.5 text-xs font-bold text-[#382216]">
                      📐 {article.fabricSpecBadge.threadOrGsm}
                    </span>
                  )}
                  {article.fabricSpecBadge.pocketDepth && (
                    <span className="rounded-xl bg-white/80 px-3 py-1.5 text-xs font-bold text-[#382216]">
                      🛏️ {article.fabricSpecBadge.pocketDepth}
                    </span>
                  )}
                  {article.fabricSpecBadge.thermalFeel && (
                    <span className="rounded-xl bg-white/80 px-3 py-1.5 text-xs font-bold text-[#4b6b50]">
                      🌡️ {article.fabricSpecBadge.thermalFeel}
                    </span>
                  )}
                </div>
              )}

              {/* Direct Answer / Veredicto Rápido */}
              <div className="mt-6 rounded-3xl border border-[#dfcab9] bg-white p-5 shadow-xs">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b96d44]">
                  {article.type === "transactional" ? "Veredicto Rápido" : "Respuesta Directa"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#382216] sm:text-base">
                  {article.directAnswer}
                </p>
              </div>
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-[0_24px_48px_-24px_rgba(56,34,22,0.45)]">
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    loading="eager"
                    decoding="async"
                    className="aspect-[3/2] h-auto w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Affiliate Transparency Disclosure */}
      <div className="border-b border-[#ebdcd0] bg-[#fcf7f3]">
        <div className="wrap py-2.5 text-[11px] text-[#765a49]">
          Transparencia editorial: analizamos fichas textiles y modelos reales con total
          independencia. Si compras a través de nuestros enlaces a Amazon, recibimos una pequeña
          comisión de afiliado sin coste adicional para ti.{" "}
          <Link href="/aviso-afiliados-amazon/" className="font-bold underline hover:text-[#382216]">
            Más información
          </Link>
          .
        </div>
      </div>

      {/* Main Content + Sticky Sidebar */}
      <div className="wrap grid grid-cols-1 gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_310px] sm:py-12">
        <article className="min-w-0">
          {/* Mobile TOC */}
          {tocItems.length >= 2 && (
            <details className="mb-8 rounded-2xl border border-[#e3cbb9] bg-white p-4 text-sm lg:hidden">
              <summary className="cursor-pointer font-display font-extrabold text-[#382216]">
                Índice de contenidos ({tocItems.length})
              </summary>
              <ol className="mt-3 space-y-2 border-t border-[#efe0d5] pt-3 text-xs">
                {tocItems.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-[#5e4435] hover:text-[#b96d44] hover:underline"
                    >
                      {i + 1}. {item.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          {/* Above-the-Fold Comparison Table */}
          {article.comparisonTable && (
            <section id="tabla-comparativa" className="mb-10 scroll-mt-24">
              <h2 className="font-display text-2xl font-black text-[#382216]">
                Tabla comparativa rápida
              </h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Transactional Products Analysis Block */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="mb-10 scroll-mt-24 space-y-5">
              <h2 className="font-display text-2xl font-black text-[#382216]">
                {article.transactionalSubtype === "single-product"
                  ? "Ficha técnica del modelo y alternativas en Amazon"
                  : "Modelos analizados y comparativa en Amazon"}
              </h2>
              {article.products.map((prod, idx) => (
                <AmazonProductCard key={prod.name} product={prod} rank={idx + 1} />
              ))}
            </section>
          )}

          {/* Structured Editorial Sections */}
          <div className="prose-qsc">
            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyHeading(sec.heading, idx);
              const HeadingTag = sec.level === 3 ? "h3" : "h2";
              return (
                <section key={`${secId}-${idx}`} className="mb-8">
                  <HeadingTag id={secId}>{sec.heading}</HeadingTag>
                  {sec.paragraphs?.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul>
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.callout && (
                    <div className="my-5 rounded-2xl border-l-4 border-[#4e3222] bg-[#eed0bc]/35 p-4 text-sm text-[#382216]">
                      <p className="!mb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#b96d44]">
                        {sec.callout.label}
                      </p>
                      <p className="!mb-0 text-sm leading-relaxed text-[#382216]">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}
                  {sec.table && <DataTable table={sec.table} />}
                </section>
              );
            })}
          </div>

          {/* Informational Contextual Amazon Recommendations (100% of informational articles) */}
          {article.type === "informational" && article.products && article.products.length > 0 && (
            <section className="my-10 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-black text-[#382216]">
                  Productos recomendados en Amazon para aplicar esta guía
                </h2>
              </div>
              {article.products.map((prod) => (
                <AmazonProductCard key={prod.name} product={prod} compact />
              ))}
            </section>
          )}

          {/* Buyer's Guide (Transactional) */}
          {article.buyersGuide && (
            <section
              id="guia-de-compra"
              className="my-10 scroll-mt-24 rounded-3xl border border-[#e3cbb9] bg-white p-6 sm:p-7"
            >
              <span className="eyebrow">Criterios de Compra</span>
              <h2 className="mt-2 font-display text-2xl font-black text-[#382216]">
                {article.buyersGuide.heading}
              </h2>
              <div className="prose-qsc mt-4">
                {article.buyersGuide.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          )}

          {/* FAQs */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="my-10 scroll-mt-24">
              <h2 className="font-display text-2xl font-black text-[#382216]">
                Preguntas frecuentes
              </h2>
              <div className="mt-4 space-y-3">
                {article.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-[#e3cbb9] bg-white p-4 open:border-[#4e3222]"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-sm font-extrabold text-[#382216] sm:text-base">
                      <span>{faq.question}</span>
                      <span className="font-mono text-xs text-[#b96d44] group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 border-t border-[#f1e4da] pt-3 text-sm leading-relaxed text-[#523b2e]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Editorial E-E-A-T Box */}
          <section className="my-10 rounded-3xl border border-[#e3cbb9] bg-[#eed0bc]/35 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b96d44]">
                  Metodología y Autoría Verificada
                </p>
                <p className="mt-1 font-display text-base font-extrabold text-[#382216]">
                  Revisado por el equipo de {SITE_NAME} · Dirección de{" "}
                  <Link href="/carlos-eden-lingan-borja/" className="underline hover:text-[#b96d44]">
                    {LEGAL_OWNER.name}
                  </Link>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5f4333]">
                  Contrastamos composición real, conteo de hilos, gramaje GSM, profundidad de fuelle
                  en colchones altos y valoraciones reales verificadas en Amazon España y USA/Latam.
                </p>
              </div>
              <Link href="/sobre-nosotros/" className="btn-pill btn-white text-xs">
                Cómo evaluamos →
              </Link>
            </div>
          </section>

          {/* Dynamically Filtered Published Related Guides */}
          {related.length > 0 && (
            <section className="mt-12 border-t border-[#e3cbb9] pt-10">
              <h2 className="font-display text-2xl font-black text-[#382216]">
                Guías y comparativas relacionadas
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/${rel.slug}/`}
                    className="linen-card spot block p-4"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b96d44]">
                      {rel.transactionalSubtype
                        ? SUBTYPE_LABELS[rel.transactionalSubtype]
                        : "Guía Informativa"}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#382216]">
                      {rel.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-[#6b5040]">
                      {rel.metaDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Sticky Desktop Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-22 space-y-5">
            {tocItems.length >= 2 && (
              <div className="rounded-3xl border border-[#e3cbb9] bg-white p-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b96d44]">
                  En esta guía
                </p>
                <ol className="mt-3 space-y-2 text-xs">
                  {tocItems.map((item, i) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-lg px-2 py-1 text-[#5e4435] hover:bg-[#faf2ec] hover:text-[#382216] transition-colors"
                      >
                        {i + 1}. {item.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="rounded-3xl border border-[#e2c2ad] bg-[#eed0bc] p-5 text-[#4e3222]">
              <p className="juno-hand text-xl font-bold">¿No sabes tu medida exacta?</p>
              <p className="mt-1.5 text-xs leading-relaxed">
                Calcula en 10 segundos el tamaño de bajera, altura de fuelle y funda nórdica ideal
                para tu colchón.
              </p>
              <Link
                href="/calculadora-medidas/"
                className="btn-pill btn-espresso mt-4 w-full text-xs"
              >
                📐 Abrir Calculadora →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
