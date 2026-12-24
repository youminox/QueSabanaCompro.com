import type { Metadata } from "next";
import Link from "next/link";
import SearchClient from "@/components/SearchClient";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador de Sábanas, Tejidos y Modelos | ${SITE_DOMAIN}`,
  description:
    "Busca guías, comparativas, marcas y modelos de sábanas, edredones, almohadas y protectores analizados en QueSabanaCompro.com.",
  alternates: { canonical: `${SITE_URL}/buscador/` },
  robots: { index: true, follow: true },
};

export default async function BuscadorPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;
  const published = getPublishedArticleIndex();

  return (
    <>
      <section className="juno-stage border-b border-[#e2c2ad] py-10 sm:py-14">
        <div className="wrap">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-[#6f503f]">
            <Link href="/" className="hover:text-[#382216]">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span className="font-bold text-[#382216]">Buscador</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-black text-[#382216] sm:text-5xl">
            Buscador de Guías, Marcas y Modelos
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5c4233] sm:text-base">
            Filtra nuestras comparativas y guías técnicas por tejido, marca o duda de lavado y
            medidas.
          </p>
        </div>
      </section>

      <section className="wrap py-10">
        <SearchClient articles={published} initialQuery={sp?.q || ""} />
      </section>
    </>
  );
}
