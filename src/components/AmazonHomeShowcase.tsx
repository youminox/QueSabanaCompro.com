"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  HOME_LIVE_SHOWCASE,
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

export default function AmazonHomeShowcase({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [bundle, setBundle] = useState<AmazonBundleResult | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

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

  useEffect(() => {
    if (region !== "ES") return;
    let active = true;
    fetchAmazonBundle({
      asins: HOME_LIVE_SHOWCASE.map((p) => p.asinES || "").filter(Boolean),
      searchQueries: HOME_LIVE_SHOWCASE.map((p) => p.queryES).filter(Boolean),
    }).then((res) => {
      if (!active) return;
      setBundle(res);
    });
    return () => {
      active = false;
    };
  }, [region]);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  const cards = useMemo(
    () =>
      HOME_LIVE_SHOWCASE.map((item) => {
        const resolved =
          region === "ES"
            ? resolveLiveItemForProduct(
                { asinES: item.asinES, queryES: item.queryES },
                bundle
              )
            : { primary: null, alternatives: [] };
        return { item, ...resolved };
      }),
    [bundle, region]
  );

  const fetchedLabel = useMemo(() => {
    if (region !== "ES") return null;
    for (const c of cards) {
      if (c.primary?.price_display && c.primary?.fetched_at) {
        return formatFetchedAtES(c.primary.fetched_at);
      }
    }
    return null;
  }, [cards, region]);

  return (
    <section className="bg-[#faf2ec] py-16">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal="">
          <div className="max-w-2xl">
            <span className="eyebrow">Catálogo Real Verificado en Amazon</span>
            <h2 className="mt-2 font-display text-3xl font-black text-[#382216] sm:text-4xl">
              Sábanas y juegos de cama estrella para renovar tu dormitorio
            </h2>
            <p className="mt-2 text-sm text-[#6b5040]">
              Algodón percal fresco, satén egipcio, viscosa de bambú y bajeras de bolsillo profundo
              con enlaces geolocalizados a Amazon España (`amazon.es`) o USA/Latinoamérica
              (`amazon.com`).
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[#dec4b2] bg-white p-1 font-mono text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#4e3222] text-white"
                  : "text-[#6e5241] hover:text-[#382216]"
              }`}
            >
              🇪🇸 Amazon.es
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#4e3222] text-white"
                  : "text-[#6e5241] hover:text-[#382216]"
              }`}
            >
              🌎 Amazon.com
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ item, primary, alternatives }) => {
            const isLiveES = region === "ES" && Boolean(primary);
            const showPrice = isLiveES && Boolean(primary?.price_display);
            const imgUrl =
              isLiveES && !brokenImages[item.id]
                ? primary?.image_large_url || primary?.image_medium_url || null
                : null;
            const firstAlt = alternatives[0] || null;

            return (
              <div
                key={item.id}
                data-reveal=""
                className="linen-card spot flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="inline-block rounded-full bg-[#eed0bc]/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4e3222]">
                      {item.badge}
                    </span>
                    {showPrice && primary?.in_stock && !primary.is_out_of_stock && (
                      <span className="rounded-full bg-[#e6f4ea] px-2 py-0.5 font-mono text-[10px] font-bold text-[#1e6b3a]">
                        ✓ En stock
                      </span>
                    )}
                  </div>

                  {imgUrl && (
                    <a
                      href={primary?.detail_page_url || "#"}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mt-3 flex h-36 w-full items-center justify-center rounded-2xl border border-[#ebdcd0] bg-white p-2.5"
                    >
                      <img
                        src={imgUrl}
                        alt={primary?.title || item.name}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="max-h-30 w-full object-contain"
                      />
                    </a>
                  )}

                  <h3 className="mt-3 font-display text-base font-extrabold leading-snug text-[#382216]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#664b3b]">
                    {item.subtitle}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px] text-[#765a49]">
                    <span className="rounded-full bg-[#faf2ec] px-2.5 py-0.5">
                      {item.fabric}
                    </span>
                    <span className="rounded-full bg-[#faf2ec] px-2.5 py-0.5">
                      {item.pocketDepth}
                    </span>
                  </div>

                  {/* Strict Hybrid Mode Price Display */}
                  {showPrice && primary && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-1.5">
                      <span className="font-display text-xl font-black text-[#382216]">
                        {primary.price_display}
                      </span>
                      {primary.list_price_display &&
                        primary.list_price_display !== primary.price_display && (
                          <span className="text-xs text-[#8a6a58] line-through">
                            {primary.list_price_display}
                          </span>
                        )}
                      {typeof primary.savings_percentage === "number" &&
                        primary.savings_percentage > 0 && (
                          <span className="rounded-full bg-[#1e6b3a] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                            -{primary.savings_percentage}%
                          </span>
                        )}
                    </div>
                  )}

                  {isLiveES && primary?.is_out_of_stock && (
                    <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-[11px] text-amber-900">
                      <p className="font-bold">⚠️ Temporalmente sin stock</p>
                      {firstAlt && (
                        <a
                          href={firstAlt.detail_page_url || "#"}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 block underline hover:text-amber-700"
                        >
                          Alternativa en stock →
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1e4da] pt-4">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={primary?.asin || item.asinES}
                    asinUS={item.asinUS}
                    overrideUrl={isLiveES ? primary?.detail_page_url : null}
                    region={region}
                    label={showPrice ? "Ver oferta" : "Ver en Amazon"}
                    compact
                    showRegionToggle={false}
                  />
                  {item.articleSlug && publishedSet.has(item.articleSlug) && (
                    <Link
                      href={`/${item.articleSlug}/`}
                      className="text-xs font-bold text-[#4e3222] underline hover:text-[#b96d44]"
                    >
                      Análisis →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {fetchedLabel && (
          <p className="mt-4 font-mono text-[10px] text-[#8a6a58]">
            Precios y disponibilidad de Amazon.es consultados el {fetchedLabel} (sujetos a cambios).
          </p>
        )}
      </div>
    </section>
  );
}
