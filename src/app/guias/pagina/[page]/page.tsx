import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Number(page);
  return {
    title: `Guías y Rankings — Página ${pageNum} | ${SITE_DOMAIN}`,
    description: `Página ${pageNum} del archivo de guías y comparativas de ropa de cama en ${SITE_DOMAIN}.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${pageNum}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const published = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(published.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 2 || pageNum > totalPages) {
    notFound();
  }

  const start = (pageNum - 1) * ITEMS_PER_HUB_PAGE;
  const items = published.slice(start, start + ITEMS_PER_HUB_PAGE);

  return (
    <>
      <section className="juno-stage border-b border-[#e2c2ad] py-12">
        <div className="wrap">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-[#6f503f]">
            <Link href="/">Inicio</Link>
            <span className="mx-2">/</span>
            <Link href="/guias/">Guías</Link>
            <span className="mx-2">/</span>
            <span className="font-bold text-[#382216]">Página {pageNum}</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-black text-[#382216] sm:text-4xl">
            Guías y Comparativas — Página {pageNum} de {totalPages}
          </h1>
        </div>
      </section>

      <section className="wrap py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="linen-card spot flex flex-col justify-between p-5"
            >
              <div>
                <span className="rounded-full bg-[#eed0bc]/70 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4e3222]">
                  {art.transactionalSubtype
                    ? SUBTYPE_LABELS[art.transactionalSubtype]
                    : "Guía Informativa"}
                </span>
                <h2 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-[#382216]">
                  {art.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#6b5040]">{art.metaDescription}</p>
              </div>
              <span className="mt-4 text-xs font-bold text-[#4e3222]">Leer completo →</span>
            </Link>
          ))}
        </div>

        <nav aria-label="Paginación" className="mt-10 flex flex-wrap justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
              className={`rounded-full px-4 py-2 font-mono text-xs font-bold ${
                p === pageNum
                  ? "bg-[#4e3222] text-white"
                  : "border border-[#e3cbb9] bg-white text-[#4e3222] hover:border-[#4e3222]"
              }`}
            >
              Página {p}
            </Link>
          ))}
        </nav>
      </section>
    </>
  );
}
