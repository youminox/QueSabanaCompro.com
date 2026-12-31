"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonSearch,
  fetchAmazonVariations,
  formatFetchedAtES,
  resolveLiveItemForProduct,
  type LiveAmazonItem,
  type LiveAmazonVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonProductCardProps {
  product: ArticleProduct;
  rank?: number;
  compact?: boolean;
  region?: AmazonStoreRegion;
  liveItem?: LiveAmazonItem | null;
  liveAlternatives?: LiveAmazonItem[];
  liveVariations?: LiveAmazonVariation[];
  isLiveControlled?: boolean;
}

export default function AmazonProductCard({
  product,
  rank,
  compact = false,
  region: controlledRegion,
  liveItem: propLiveItem = null,
  liveAlternatives: propAlternatives = [],
  liveVariations: propVariations = [],
  isLiveControlled = false,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");
  const [selfLiveItem, setSelfLiveItem] = useState<LiveAmazonItem | null>(null);
  const [selfAlternatives, setSelfAlternatives] = useState<LiveAmazonItem[]>([]);
  const [extraAlternatives, setExtraAlternatives] = useState<LiveAmazonItem[]>([]);
  const [loadedVariations, setLoadedVariations] = useState<LiveAmazonVariation[]>([]);
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onRegionChange = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonStoreRegion>;
      if (custom?.detail === "ES" || custom?.detail === "US") {
        setDetectedRegion(custom.detail);
      }
    };
    window.addEventListener("qsc-region-change", onRegionChange);
    return () => window.removeEventListener("qsc-region-change", onRegionChange);
  }, []);

  const region = controlledRegion ?? detectedRegion;

  // Standalone self-fetch only when not orchestrated by AmazonLiveComparisonBlock
  useEffect(() => {
    if (isLiveControlled || region !== "ES") return;
    let active = true;
    fetchAmazonBundle({
      asins: product.asinES ? [product.asinES] : [],
      searchQueries: product.queryES ? [product.queryES] : [],
      variationAsin: product.asinES || undefined,
    }).then((bundle) => {
      if (!active || !bundle.live) return;
      const resolved = resolveLiveItemForProduct(
        { asinES: product.asinES, queryES: product.queryES },
        bundle
      );
      setSelfLiveItem(resolved.primary);
      setSelfAlternatives(resolved.alternatives);
      if (bundle.variations.length > 1) {
        setLoadedVariations(bundle.variations);
      }
    });
    return () => {
      active = false;
    };
  }, [isLiveControlled, region, product.asinES, product.queryES]);

  const baseLiveItem = isLiveControlled ? propLiveItem : selfLiveItem;
  const baseAlternatives = isLiveControlled ? propAlternatives : selfAlternatives;

  const variations = useMemo(() => {
    if (propVariations.length > 1) return propVariations;
    if (loadedVariations.length > 1) return loadedVariations;
    return [];
  }, [propVariations, loadedVariations]);

  // Fetch variations on-demand if a live ES item resolved via search has an ASIN
  useEffect(() => {
    if (region !== "ES" || !baseLiveItem?.asin || variations.length > 1) return;
    if (rank !== 1 && compact) return;
    let active = true;
    fetchAmazonVariations(baseLiveItem.asin).then((res) => {
      if (!active) return;
      if (res.variations.length > 1) {
        setLoadedVariations(res.variations);
      }
    });
    return () => {
      active = false;
    };
  }, [region, baseLiveItem?.asin, variations.length, rank, compact]);

  const selectedVariation = useMemo(() => {
    if (!selectedVariationAsin || variations.length === 0) return null;
    return variations.find((v) => v.asin === selectedVariationAsin) || null;
  }, [selectedVariationAsin, variations]);

  const isLiveES = region === "ES" && Boolean(baseLiveItem);

  const activeImageUrl = useMemo(() => {
    if (!isLiveES || imgError) return null;
    return (
      selectedVariation?.image_url ||
      baseLiveItem?.image_large_url ||
      baseLiveItem?.image_medium_url ||
      null
    );
  }, [isLiveES, imgError, selectedVariation, baseLiveItem]);

  const activePriceDisplay = isLiveES
    ? selectedVariation?.price_display ?? baseLiveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = isLiveES
    ? selectedVariation?.list_price_display ?? baseLiveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isLiveES
    ? selectedVariation?.savings_percentage ?? baseLiveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isLiveES
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(baseLiveItem?.in_stock)
    : false;
  const activeOutOfStock = isLiveES
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(baseLiveItem?.is_out_of_stock)
    : false;
  const activeDetailUrl = isLiveES
    ? selectedVariation?.detail_page_url || baseLiveItem?.detail_page_url || null
    : null;

  // Automatic SearchItems fallback when item is out of stock on Amazon.es
  useEffect(() => {
    if (!activeOutOfStock || region !== "ES") return;
    if (baseAlternatives.length > 0 || extraAlternatives.length > 0) return;
    let active = true;
    fetchAmazonSearch(product.queryES, 4).then((results) => {
      if (!active) return;
      const inStockAlts = results.filter(
        (r) =>
          r.asin !== (selectedVariation?.asin || baseLiveItem?.asin) &&
          r.in_stock &&
          !r.is_out_of_stock
      );
      setExtraAlternatives(inStockAlts.slice(0, 2));
    });
    return () => {
      active = false;
    };
  }, [
    activeOutOfStock,
    region,
    baseAlternatives.length,
    extraAlternatives.length,
    product.queryES,
    selectedVariation?.asin,
    baseLiveItem?.asin,
  ]);

  const inStockAlternatives = useMemo(() => {
    const combined = [...baseAlternatives, ...extraAlternatives].filter(
      (a) => a.in_stock && !a.is_out_of_stock && a.asin !== (selectedVariation?.asin || baseLiveItem?.asin)
    );
    const seen = new Set<string>();
    return combined.filter((a) => {
      if (seen.has(a.asin)) return false;
      seen.add(a.asin);
      return true;
    }).slice(0, 2);
  }, [baseAlternatives, extraAlternatives, selectedVariation?.asin, baseLiveItem?.asin]);

  const formattedFetchedAt = isLiveES && activePriceDisplay
    ? formatFetchedAtES(baseLiveItem?.fetched_at)
    : null;

  const showLivePriceBlock = isLiveES && Boolean(activePriceDisplay);

  return (
    <div className="linen-card spot overflow-hidden p-5 sm:p-6">
      <div className={`grid gap-5 ${activeImageUrl ? "sm:grid-cols-[156px_minmax(0,1fr)]" : ""}`}>
        {/* HD Amazon Photo in clean white frame (ONLY when live ES image is available) */}
        {activeImageUrl && (
          <a
            href={activeDetailUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex items-center justify-center rounded-2xl border border-[#ebdcd0] bg-white p-3 transition hover:border-[#cf9673]"
          >
            <img
              src={activeImageUrl}
              alt={selectedVariation?.title || baseLiveItem?.title || product.name}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className="h-36 w-full object-contain sm:h-40"
            />
          </a>
        )}

        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                {typeof rank === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#4e3222] font-mono text-xs font-extrabold text-white">
                    #{rank}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex items-center rounded-full bg-[#eed0bc] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#4e3222]">
                    {product.badge}
                  </span>
                )}
                {showLivePriceBlock && activeInStock && !activeOutOfStock && (
                  <span className="inline-flex items-center rounded-full bg-[#e6f4ea] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#1e6b3a]">
                    ✓ En stock
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 font-display text-xl font-extrabold text-[#382216] sm:text-2xl">
                {product.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#b96d44]">
                Ideal para: <span className="font-normal text-[#5e4435]">{product.bestFor}</span>
              </p>
            </div>

            {/* Live ES Price (Strict Hybrid Mode: ONLY when region === "ES" && live && price_display) */}
            <div className="flex flex-col items-start gap-2 sm:items-end">
              {showLivePriceBlock && (
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-2xl font-black text-[#382216]">
                    {activePriceDisplay}
                  </span>
                  {activeListPriceDisplay && activeListPriceDisplay !== activePriceDisplay && (
                    <span className="text-xs font-medium text-[#8a6a58] line-through">
                      {activeListPriceDisplay}
                    </span>
                  )}
                  {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                    <span className="rounded-full bg-[#1e6b3a] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      -{activeSavingsPct}%
                    </span>
                  )}
                </div>
              )}

              <AmazonButton
                queryES={product.queryES}
                queryUS={product.queryUS}
                asinES={selectedVariation?.asin || baseLiveItem?.asin || product.asinES}
                asinUS={product.asinUS}
                overrideUrl={activeDetailUrl}
                region={region}
                label={showLivePriceBlock ? "Ver oferta en Amazon" : "Comprobar precio"}
                compact={compact}
                showRegionToggle={!isLiveControlled}
              />
            </div>
          </div>

          {/* Interactive GetVariations Selector when variations.length > 1 */}
          {isLiveES && variations.length > 1 && (
            <div className="mt-3.5 rounded-2xl border border-[#ebdcd0] bg-[#fcf7f3] p-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                Opciones disponibles en Amazon.es ({variations.length}):
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {variations.slice(0, 8).map((v) => {
                  const isSelected = (selectedVariation?.asin || baseLiveItem?.asin) === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => {
                        setImgError(false);
                        setSelectedVariationAsin(v.asin);
                      }}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? "border-[#4e3222] bg-[#4e3222] text-white"
                          : "border-[#dec4b2] bg-white text-[#4e3222] hover:border-[#4e3222]"
                      }`}
                    >
                      {v.label}
                      {v.price_display ? ` · ${v.price_display}` : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Amber Out-of-Stock Alert + Automatic In-Stock Alternatives via SearchItems */}
          {activeOutOfStock && (
            <div className="mt-3.5 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
              <p className="font-bold text-amber-900">
                ⚠️ Temporalmente sin stock en Amazon.es
              </p>
              {inStockAlternatives.length > 0 ? (
                <div className="mt-2.5 space-y-2">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800">
                    Alternativas en stock disponibles ahora:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {inStockAlternatives.map((alt) => (
                      <a
                        key={alt.asin}
                        href={alt.detail_page_url || "#"}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-white p-2 hover:border-amber-500 transition-colors"
                      >
                        {(alt.image_medium_url || alt.image_large_url) && (
                          <img
                            src={alt.image_medium_url || alt.image_large_url || ""}
                            alt={alt.title || "Alternativa en stock"}
                            loading="lazy"
                            className="h-12 w-12 shrink-0 rounded-lg bg-white object-contain p-0.5"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-[11px] font-bold text-[#382216]">
                            {alt.title || "Alternativa equivalente"}
                          </p>
                          <div className="mt-0.5 flex items-center gap-1.5">
                            {alt.price_display && (
                              <span className="font-mono text-[11px] font-extrabold text-[#1e6b3a]">
                                {alt.price_display}
                              </span>
                            )}
                            <span className="font-mono text-[10px] font-semibold text-[#1e6b3a]">
                              ✓ En stock
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="mt-1 text-[11px] text-amber-800">
                  Puedes comprobar otros colores o tallas disponibles directamente en el botón de Amazon.
                </p>
              )}
            </div>
          )}

          {/* Legal timestamp footer (ONLY when a live ES price is shown) */}
          {formattedFetchedAt && (
            <p className="mt-2 font-mono text-[10px] text-[#8a6a58]">
              Precio y disponibilidad en Amazon.es consultados el {formattedFetchedAt} (sujetos a cambios).
            </p>
          )}
        </div>
      </div>

      {/* Technical textile badges */}
      {(product.fabricComposition ||
        product.threadCountOrGsm ||
        product.pocketDepthCm ||
        product.careTemp) && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {product.fabricComposition && (
            <div className="rounded-xl border border-[#ebdcd0] bg-[#faf2ec] px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                Tejido
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#382216]">{product.fabricComposition}</p>
            </div>
          )}
          {product.threadCountOrGsm && (
            <div className="rounded-xl border border-[#ebdcd0] bg-[#faf2ec] px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                Hilos / Gramaje
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#382216]">{product.threadCountOrGsm}</p>
            </div>
          )}
          {product.pocketDepthCm && (
            <div className="rounded-xl border border-[#ebdcd0] bg-[#faf2ec] px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                Fuelle / Ajuste
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#382216]">{product.pocketDepthCm}</p>
            </div>
          )}
          {product.careTemp && (
            <div className="rounded-xl border border-[#ebdcd0] bg-[#faf2ec] px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                Lavado
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#382216]">{product.careTemp}</p>
            </div>
          )}
        </div>
      )}

      {product.analysis && (
        <p className="mt-4 text-sm leading-relaxed text-[#463226]">{product.analysis}</p>
      )}

      {!compact && (product.pros.length > 0 || product.cons.length > 0) && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#cde0cf] bg-[#f4faf5] p-3.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#3d5c42]">
              ✓ Puntos fuertes
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-[#2d4431]">
              {product.pros.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="mt-0.5 text-[#4b6b50]">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#efd2c6] bg-[#fdf5f1] p-3.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9d4a27]">
              ✕ A tener en cuenta
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-[#69351f]">
              {product.cons.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="mt-0.5 text-[#b96d44]">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#e4cfc0] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#664b3b]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
