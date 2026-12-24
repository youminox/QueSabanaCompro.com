import Link from "next/link";
import { ITEMS_PER_HUB_PAGE, type ClusterMeta } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  cluster,
  articles,
  page,
}: {
  cluster: ClusterMeta;
  articles: ArticleCardDTO[];
  page: number;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = articles.slice(start, start + ITEMS_PER_HUB_PAGE);

  const txCount = articles.filter((a) => a.type === "transactional").length;
  const infoCount = articles.filter((a) => a.type === "informational").length;

  return (
    <>
      <section className="juno-stage border-b border-[#e2c2ad] py-12 sm:py-16">
        <div className="wrap">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-[#6f503f]">
            <Link href="/" className="hover:text-[#382216]">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span className="font-bold text-[#382216]">{cluster.name}</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#4e3222] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              <span>{cluster.icon}</span>
              <span>{cluster.badge}</span>
            </span>
            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#382216] sm:text-5xl">
              {cluster.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5c4233]">{cluster.description}</p>
            <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs font-bold text-[#4e3222]">
              <span className="rounded-full bg-white/85 px-3 py-1">
                {articles.length} guías activas
              </span>
              <span className="rounded-full bg-white/85 px-3 py-1">
                {txCount} comparativas y modelos
              </span>
              <span className="rounded-full bg-white/85 px-3 py-1">
                {infoCount} guías informativas
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((art) => (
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
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#eed0bc]/65 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4e3222]">
                      {art.transactionalSubtype
                        ? SUBTYPE_LABELS[art.transactionalSubtype]
                        : "Guía Textil"}
                    </span>
                    <span className="font-mono text-[10px] text-[#8a6a58]">{art.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-[#382216] group-hover:text-[#b96d44] transition-colors">
                    {art.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#6b5040]">
                    {art.metaDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center text-xs font-bold text-[#4e3222] group-hover:text-[#b96d44]">
                  Leer guía completa →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Crawlable HTML Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Paginación de categoría"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              const href =
                p === 1
                  ? `/categoria/${cluster.id}/`
                  : `/categoria/${cluster.id}/pagina/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-bold transition-colors ${
                    p === safePage
                      ? "bg-[#4e3222] text-white"
                      : "border border-[#e3cbb9] bg-white text-[#4e3222] hover:border-[#4e3222]"
                  }`}
                >
                  Página {p}
                </Link>
              );
            })}
          </nav>
        )}
      </section>
    </>
  );
}
