"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatFetchedAtES,
  resolveLiveItemForProduct,
  type AmazonBundleResult,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  id?: string;
  heading: string;
  products: ArticleProduct[];
  compact?: boolean;
  showRanks?: boolean;
}

export default function AmazonLiveComparisonBlock({
  id,
  heading,
  products,
  compact = false,
  showRanks = true,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResult | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonStoreRegion>;
      if (custom?.detail === "ES" || custom?.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener("qsc-region-change", onRegionChange);
    return () => window.removeEventListener("qsc-region-change", onRegionChange);
  }, []);

  const asinsKey = useMemo(
    () => products.map((p) => p.asinES || "").filter(Boolean).join(","),
    [products]
  );
  const queriesKey = useMemo(
    () => products.map((p) => p.queryES || "").filter(Boolean).join("|"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) return;
    let active = true;
    const asins = products.map((p) => p.asinES || "").filter(Boolean);
    const searchQueries = products.map((p) => p.queryES || "").filter(Boolean);
    const firstAsin = asins[0] || undefined;

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: firstAsin,
    }).then((res) => {
      if (!active) return;
      setBundle(res);
    });

    return () => {
      active = false;
    };
  }, [region, asinsKey, queriesKey, products]);

  const resolvedRows = useMemo(
    () =>
      products.map((product) => {
        const resolved =
          region === "ES"
            ? resolveLiveItemForProduct(
                { asinES: product.asinES, queryES: product.queryES },
                bundle
              )
            : { primary: null, alternatives: [] };
        return {
          product,
          primary: resolved.primary,
          alternatives: resolved.alternatives,
        };
      }),
    [products, bundle, region]
  );

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return null;
    for (const row of resolvedRows) {
      if (row.primary?.price_display && row.primary?.fetched_at) {
        return formatFetchedAtES(row.primary.fetched_at);
      }
    }
    return null;
  }, [region, resolvedRows]);

  const canToggleView = products.length >= 2;

  return (
    <section id={id} className="mb-10 scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-black text-[#382216]">{heading}</h2>

        <div className="flex flex-wrap items-center gap-2">
          {/* Store Region Switcher */}
          <div className="inline-flex rounded-full border border-[#dec4b2] bg-white p-0.5 font-mono text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#4e3222] text-white"
                  : "text-[#6e5241] hover:text-[#382216]"
              }`}
            >
              🇪🇸 ES
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#4e3222] text-white"
                  : "text-[#6e5241] hover:text-[#382216]"
              }`}
            >
              🌎 US
            </button>
          </div>

          {/* Toggle Tarjetas / Tabla Comparativa */}
          {canToggleView && (
            <div
              role="group"
              aria-label="Modo de visualización de comparativa"
              className="inline-flex rounded-full border border-[#dec4b2] bg-white p-0.5 font-mono text-[11px] font-bold"
            >
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-[#eed0bc] text-[#382216]"
                    : "text-[#6e5241] hover:text-[#382216]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === "table"
                    ? "bg-[#eed0bc] text-[#382216]"
                    : "text-[#6e5241] hover:text-[#382216]"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          )}
        </div>
      </div>

      {viewMode === "cards" || !canToggleView ? (
        <div className="space-y-5">
          {resolvedRows.map(({ product, primary, alternatives }, idx) => (
            <AmazonProductCard
              key={product.name}
              product={product}
              rank={showRanks ? idx + 1 : undefined}
              compact={compact}
              region={region}
              liveItem={primary}
              liveAlternatives={alternatives}
              liveVariations={idx === 0 && bundle?.variations ? bundle.variations : []}
              isLiveControlled
            />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#e3cbb9] bg-white shadow-xs">
          <table className="w-full min-w-[660px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#4e3222] text-white">
                <th className="px-4 py-3 font-display text-xs font-bold">Modelo</th>
                <th className="px-4 py-3 font-display text-xs font-bold">Tejido / Hilos</th>
                <th className="px-4 py-3 font-display text-xs font-bold">Fuelle / Ajuste</th>
                <th className="px-4 py-3 font-display text-xs font-bold">Ideal para</th>
                <th className="px-4 py-3 font-display text-xs font-bold">Amazon ({region})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe0d5]">
              {resolvedRows.map(({ product, primary }, idx) => {
                const isLivePrice = region === "ES" && Boolean(primary?.price_display);
                const imgUrl =
                  region === "ES"
                    ? primary?.image_medium_url || primary?.image_large_url || null
                    : null;
                const href =
                  (region === "ES" && primary?.detail_page_url) ||
                  buildAmazonUrl(
                    {
                      queryES: product.queryES,
                      queryUS: product.queryUS,
                      asinES: primary?.asin || product.asinES,
                      asinUS: product.asinUS,
                    },
                    region
                  );

                return (
                  <tr key={product.name} className={idx % 2 === 0 ? "bg-white" : "bg-[#fcf8f5]"}>
                    <td className="px-4 py-3.5 align-top">
                      <div className="flex items-start gap-2.5">
                        {imgUrl && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#ebdcd0] bg-white p-1">
                            <img
                              src={imgUrl}
                              alt={product.name}
                              loading="lazy"
                              className="max-h-10 max-w-10 object-contain"
                            />
                          </div>
                        )}
                        <div>
                          {showRanks && (
                            <span className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#4e3222] font-mono text-[10px] font-bold text-white">
                              {idx + 1}
                            </span>
                          )}
                          <span className="font-bold text-[#382216]">{product.name}</span>
                          {product.badge && (
                            <div className="mt-1">
                              <span className="inline-block rounded-full bg-[#eed0bc]/75 px-2 py-0.5 font-mono text-[10px] font-bold text-[#4e3222]">
                                {product.badge}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs text-[#4f382b]">
                      <p className="font-semibold text-[#382216]">
                        {product.fabricComposition || "—"}
                      </p>
                      {product.threadCountOrGsm && (
                        <p className="mt-0.5 text-[11px] text-[#765a49]">
                          {product.threadCountOrGsm}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs text-[#4f382b]">
                      {product.pocketDepthCm || "Estándar"}
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs text-[#4f382b]">
                      {product.bestFor}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <div className="flex flex-col items-start gap-1.5">
                        {isLivePrice && primary && (
                          <div className="flex flex-wrap items-baseline gap-1.5">
                            <span className="font-display text-sm font-black text-[#382216]">
                              {primary.price_display}
                            </span>
                            {primary.list_price_display &&
                              primary.list_price_display !== primary.price_display && (
                                <span className="text-[11px] text-[#8a6a58] line-through">
                                  {primary.list_price_display}
                                </span>
                              )}
                            {typeof primary.savings_percentage === "number" &&
                              primary.savings_percentage > 0 && (
                                <span className="rounded-full bg-[#1e6b3a] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                  -{primary.savings_percentage}%
                                </span>
                              )}
                          </div>
                        )}
                        {isLivePrice && primary?.in_stock && !primary.is_out_of_stock && (
                          <span className="font-mono text-[10px] font-bold text-[#1e6b3a]">
                            ✓ En stock
                          </span>
                        )}
                        {region === "ES" && primary?.is_out_of_stock && (
                          <span className="font-mono text-[10px] font-bold text-amber-800">
                            ⚠️ Temporalmente sin stock
                          </span>
                        )}
                        <a
                          href={href}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="btn-pill btn-espresso !px-3.5 !py-1.5 text-[11px]"
                        >
                          {isLivePrice ? "Ver oferta" : "Ver en Amazon"}
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {latestFetchedAt && (
        <p className="font-mono text-[10px] text-[#8a6a58]">
          Precios y disponibilidad de Amazon.es actualizados el {latestFetchedAt}. Sujetos a cambios
          en el momento de la compra.
        </p>
      )}
    </section>
  );
}
