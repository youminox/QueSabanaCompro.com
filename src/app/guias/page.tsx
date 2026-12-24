import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Índice de Guías, Rankings y Comparativas | ${SITE_DOMAIN}`,
  description:
    "Explora todas las guías publicadas sobre sábanas de algodón, bambú, lino, edredones, almohadas, protectores de colchón y medidas de cama.",
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasIndexPage() {
  const published = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  const items = published.slice(0, ITEMS_PER_HUB_PAGE);

  return (
    <>
      <section className="juno-stage border-b border-[#e2c2ad] py-12">
        <div className="wrap">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-[#6f503f]">
            <Link href="/" className="hover:text-[#382216]">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span className="font-bold text-[#382216]">Guías y Rankings</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-black text-[#382216] sm:text-5xl">
            Índice Completo de Guías y Comparativas
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5c4233] sm:text-base">
            {published.length} artículos activos indexados actualmente sobre medidas de colchón,
            tejidos, marcas y comparativas reales de Amazon.
          </p>
        </div>
      </section>

      <section className="wrap py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="linen-card spot group flex flex-col overflow-hidden"
            >
              {art.type === "transactional" && art.requiresImage && art.image && (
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
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="rounded-full bg-[#eed0bc]/70 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4e3222]">
                    {art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía Informativa"}
                  </span>
                  <h2 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-[#382216] group-hover:text-[#b96d44]">
                    {art.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#6b5040]">
                    {art.metaDescription}
                  </p>
                </div>
                <span className="mt-4 text-xs font-bold text-[#4e3222]">Leer completo →</span>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav aria-label="Paginación de guías" className="mt-10 flex flex-wrap justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
                className={`rounded-full px-4 py-2 font-mono text-xs font-bold ${
                  p === 1
                    ? "bg-[#4e3222] text-white"
                    : "border border-[#e3cbb9] bg-white text-[#4e3222] hover:border-[#4e3222]"
                }`}
              >
                Página {p}
              </Link>
            ))}
          </nav>
        )}
      </section>
    </>
  );
}
