"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CLUSTERS } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function SearchClient({
  articles,
  initialQuery = "",
}: {
  articles: ArticleCardDTO[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [clusterFilter, setClusterFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "transactional" | "informational">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (clusterFilter !== "all" && a.cluster !== clusterFilter) return false;
      if (typeFilter !== "all" && a.type !== typeFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.primaryKeyword.toLowerCase().includes(q) ||
        a.metaDescription.toLowerCase().includes(q)
      );
    });
  }, [articles, query, clusterFilter, typeFilter]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#e3cbb9] bg-white p-5 sm:p-6">
        <div className="grid gap-3 md:grid-cols-12">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca marca, tejido o duda (ej. California Design Den, percal, bambú, 400 hilos, percarbonato)..."
            className="rounded-full border border-[#dec4b2] bg-[#faf2ec] px-4 py-3 text-sm text-[#382216] outline-none focus:border-[#4e3222] md:col-span-6"
          />
          <select
            value={clusterFilter}
            onChange={(e) => setClusterFilter(e.target.value)}
            className="rounded-full border border-[#dec4b2] bg-[#faf2ec] px-4 py-3 text-xs font-bold text-[#4e3222] outline-none md:col-span-3"
          >
            <option value="all">Todas las categorías (7)</option>
            {CLUSTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.shortName}
              </option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) =>
              setTypeFilter(e.target.value as "all" | "transactional" | "informational")
            }
            className="rounded-full border border-[#dec4b2] bg-[#faf2ec] px-4 py-3 text-xs font-bold text-[#4e3222] outline-none md:col-span-3"
          >
            <option value="all">Todos los tipos</option>
            <option value="transactional">Comparativas y Modelos</option>
            <option value="informational">Guías Informativas</option>
          </select>
        </div>
        <p className="mt-3 font-mono text-xs text-[#765a49]">
          Mostrando <strong>{filtered.length}</strong> de {articles.length} guías publicadas.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 48).map((art) => (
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
              <h2 className="mt-2.5 font-display text-base font-extrabold leading-snug text-[#382216]">
                {art.title}
              </h2>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#6b5040]">{art.metaDescription}</p>
            </div>
            <span className="mt-4 text-xs font-bold text-[#b96d44]">Abrir guía →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
