"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  resolveLiveItemForProduct,
  type LiveAmazonItem,
} from "@/lib/amazon-creators-client";
import {
  MATTRESS_PRESETS,
  calculateSheetRecommendation,
  type SizeStandardRegion,
  type ThermalProfile,
} from "@/lib/bed-sizing-data";
import { PREFILL_SELECTOR_EVENT, openChat } from "@/lib/chat-constants";

const THERMAL_OPTIONS: { id: ThermalProfile; label: string; desc: string; icon: string }[] = [
  { id: "equilibrado", label: "Todo el año", desc: "Percal / Satén 100% algodón", icon: "⚖️" },
  { id: "caluroso", label: "Paso calor / Sudo", desc: "Bambú / Tencel cooling", icon: "🌬️" },
  { id: "friolero", label: "Soy friolero", desc: "Franela algodón / Coralina", icon: "🔥" },
  { id: "piel-sensible", label: "Piel sensible", desc: "Orgánico GOTS / Hipoalergénico", icon: "🌿" },
];

export default function SheetSizeSelector({
  publishedSlugs = [],
  embedded = false,
}: {
  publishedSlugs?: string[];
  embedded?: boolean;
}) {
  const [regionTab, setRegionTab] = useState<SizeStandardRegion>("ES");
  const [selectedPresetId, setSelectedPresetId] = useState<string>("es-150-200");
  const [widthCm, setWidthCm] = useState<number>(150);
  const [lengthCm, setLengthCm] = useState<number>(200);
  const [heightCm, setHeightCm] = useState<number>(30);
  const [thermalProfile, setThermalProfile] = useState<ThermalProfile>("equilibrado");
  const [storeRegion, setStoreRegion] = useState<AmazonStoreRegion>("ES");
  const [liveMatch, setLiveMatch] = useState<LiveAmazonItem | null>(null);

  useEffect(() => {
    setStoreRegion(detectUserAmazonRegion());
    const onRegionChange = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonStoreRegion>;
      if (custom?.detail === "ES" || custom?.detail === "US") {
        setStoreRegion(custom.detail);
      }
    };
    window.addEventListener("qsc-region-change", onRegionChange);
    return () => window.removeEventListener("qsc-region-change", onRegionChange);
  }, []);

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const custom = ev as CustomEvent<{
        region?: SizeStandardRegion;
        widthCm?: number;
        lengthCm?: number;
        heightCm?: number;
      }>;
      if (custom.detail?.region) setRegionTab(custom.detail.region);
      if (custom.detail?.widthCm) setWidthCm(custom.detail.widthCm);
      if (custom.detail?.lengthCm) setLengthCm(custom.detail.lengthCm);
      if (custom.detail?.heightCm) setHeightCm(custom.detail.heightCm);
    };
    window.addEventListener(PREFILL_SELECTOR_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_SELECTOR_EVENT, onPrefill);
  }, []);

  const regionPresets = useMemo(
    () =>
      regionTab === "CUSTOM"
        ? []
        : MATTRESS_PRESETS.filter((p) => p.region === regionTab),
    [regionTab]
  );

  const activePreset = useMemo(
    () => MATTRESS_PRESETS.find((p) => p.id === selectedPresetId) || null,
    [selectedPresetId]
  );

  const result = useMemo(
    () =>
      calculateSheetRecommendation({
        widthCm,
        lengthCm,
        heightCm,
        thermalProfile,
      }),
    [widthCm, lengthCm, heightCm, thermalProfile]
  );

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    if (storeRegion !== "ES") {
      setLiveMatch(null);
      return;
    }
    let active = true;
    const timer = setTimeout(() => {
      fetchAmazonBundle({ searchQueries: [result.recommendedQueryES] }).then((bundle) => {
        if (!active) return;
        const resolved = resolveLiveItemForProduct(
          { queryES: result.recommendedQueryES },
          bundle
        );
        setLiveMatch(resolved.primary);
      });
    }, 250);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [storeRegion, result.recommendedQueryES]);

  const handleSelectPreset = (id: string) => {
    const found = MATTRESS_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setSelectedPresetId(found.id);
    setWidthCm(found.widthCm);
    setLengthCm(found.lengthCm);
    setHeightCm(found.defaultHeightCm);
  };

  const handleRegionSwitch = (tab: SizeStandardRegion) => {
    setRegionTab(tab);
    if (tab !== "CUSTOM") {
      const first = MATTRESS_PRESETS.find((p) => p.region === tab);
      if (first) handleSelectPreset(first.id);
    }
  };

  const pocketFillPct = Math.min(100, Math.round(((heightCm - 15) / 35) * 100));

  return (
    <section
      id="selector-medidas"
      className={`scroll-mt-24 ${embedded ? "py-12 sm:py-16" : "py-8 sm:py-12"}`}
    >
      <div className="wrap">
        <div className="overflow-hidden rounded-[2rem] border border-[#e3cbb9] bg-white shadow-[0_28px_60px_-34px_rgba(78,50,34,0.28)]">
          {/* Header Bar */}
          <div className="border-b border-[#efe0d5] bg-[#faf2ec] px-6 py-6 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Herramienta Interactiva Oficial</span>
                <h2 className="mt-2 font-display text-2xl font-black text-[#382216] sm:text-3xl">
                  Selector de Medidas de Sábanas y Altura de Colchón
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm text-[#6b5040]">
                  Introduce el ancho, largo y grosor total (colchón + topper) para obtener la talla
                  exacta de sábana bajera, profundidad de fuelle, encimera, funda nórdica y
                  equivalencia internacional entre España, EE. UU. y Latinoamérica.
                </p>
              </div>
              <span className="juno-hand hidden -rotate-3 rounded-full bg-[#eed0bc] px-4 py-1 text-lg font-bold text-[#4e3222] md:inline-block">
                ¡No vuelvas a comprar bajeras cortas!
              </span>
            </div>

            {/* Region Tabs */}
            <div className="mt-5 flex flex-wrap gap-2">
              {(
                [
                  ["ES", "🇪🇸 España (cm)"],
                  ["US", "🇺🇸 USA / Internacional"],
                  ["LATAM", "🌎 Latinoamérica (Plazas)"],
                  ["CUSTOM", "📏 Medida Exacta (cm)"],
                ] as [SizeStandardRegion, string][]
              ).map(([tab, label]) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleRegionSwitch(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    regionTab === tab
                      ? "bg-[#4e3222] text-white shadow-xs"
                      : "border border-[#dec4b2] bg-white text-[#5d4334] hover:border-[#4e3222]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Body Grid */}
          <div className="grid gap-8 p-6 lg:grid-cols-12 sm:p-8">
            {/* Left Controls */}
            <div className="space-y-6 lg:col-span-6">
              {regionTab !== "CUSTOM" && (
                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#8a6a58]">
                    1. Elige tu tamaño de colchón
                  </label>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {regionPresets.map((preset) => {
                      const active = selectedPresetId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleSelectPreset(preset.id)}
                          className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                            active
                              ? "border-[#4e3222] bg-[#eed0bc]/55 shadow-xs"
                              : "border-[#ebdcd0] bg-[#fcf8f5] hover:border-[#cf9673]"
                          }`}
                        >
                          <p className="font-display text-sm font-extrabold text-[#382216]">
                            {preset.label}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#765a49]">{preset.sublabel}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Sliders for Exact Width / Length / Height (Always editable for precision) */}
              <div className="rounded-2xl border border-[#ebdcd0] bg-[#faf2ec]/70 p-4 sm:p-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8a6a58]">
                  {regionTab === "CUSTOM"
                    ? "1. Ajusta las dimensiones exactas en cm"
                    : "2. Afina las medidas exactas y la altura del colchón"}
                </p>

                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#382216]">
                      <span>Ancho del colchón</span>
                      <span className="font-mono text-[#b96d44]">{widthCm} cm</span>
                    </div>
                    <input
                      type="range"
                      min={60}
                      max={210}
                      step={1}
                      value={widthCm}
                      onChange={(e) => {
                        setWidthCm(Number(e.target.value));
                        setSelectedPresetId("");
                      }}
                      className="mt-1.5 w-full accent-[#4e3222] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#382216]">
                      <span>Largo del colchón</span>
                      <span className="font-mono text-[#b96d44]">{lengthCm} cm</span>
                    </div>
                    <input
                      type="range"
                      min={120}
                      max={220}
                      step={1}
                      value={lengthCm}
                      onChange={(e) => {
                        setLengthCm(Number(e.target.value));
                        setSelectedPresetId("");
                      }}
                      className="mt-1.5 w-full accent-[#4e3222] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#382216]">
                      <span>Altura total (colchón + topper si usas)</span>
                      <span className="font-mono text-[#b96d44]">{heightCm} cm</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={48}
                      step={1}
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      className="mt-1.5 w-full accent-[#4e3222] cursor-pointer"
                    />
                    <div className="mt-1 flex justify-between font-mono text-[10px] text-[#8a6a58]">
                      <span>15 cm (fino)</span>
                      <span>28 cm (estándar)</span>
                      <span>35+ cm (colchón alto)</span>
                      <span>48 cm</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Thermal Profile */}
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#8a6a58]">
                  3. ¿Cómo duermes de temperatura?
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {THERMAL_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setThermalProfile(opt.id)}
                      className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                        thermalProfile === opt.id
                          ? "border-[#4e3222] bg-[#4e3222] text-white"
                          : "border-[#ebdcd0] bg-white text-[#4e3222] hover:border-[#cf9673]"
                      }`}
                    >
                      <p className="text-xs font-extrabold">
                        {opt.icon} {opt.label}
                      </p>
                      <p
                        className={`mt-0.5 text-[11px] ${
                          thermalProfile === opt.id ? "text-[#eed0bc]" : "text-[#765a49]"
                        }`}
                      >
                        {opt.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Results Panel */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#e3cbb9] bg-[#faf2ec] p-5 sm:p-6 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#4e3222] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                    Resultado Exacto
                  </span>
                  <span className="font-mono text-xs font-bold text-[#765a49]">
                    Colchón {widthCm} × {lengthCm} × {heightCm} cm
                  </span>
                </div>

                {/* Live Pocket Depth Gauge */}
                <div className="mt-4 rounded-2xl border border-[#e4cfc0] bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                      Fuelle / Bolsillo Mínimo Recomendado
                    </p>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                        result.pocketCategory === "estandar"
                          ? "bg-[#e7f3e8] text-[#35553a]"
                          : result.pocketCategory === "profundo"
                          ? "bg-[#f8e3d5] text-[#9b4a25]"
                          : "bg-[#4e3222] text-white"
                      }`}
                    >
                      Mín. {result.minPocketDepthCm} cm
                    </span>
                  </div>
                  <p className="mt-1 font-display text-lg font-black text-[#382216]">
                    {result.pocketLabel}
                  </p>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#efe0d5]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#4b6b50] via-[#cf9673] to-[#4e3222] transition-all duration-300"
                      style={{ width: `${Math.max(18, pocketFillPct)}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c4335]">
                    {result.pocketAdvice}
                  </p>
                </div>

                {/* Core Exact Measurements Grid */}
                <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#e4cfc0] bg-white p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                      Sábana Bajera Ajustable
                    </p>
                    <p className="mt-1 font-display text-sm font-extrabold text-[#382216]">
                      {result.fittedSheetSize}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#765a49]">
                      Altura lateral ≥ {result.minPocketDepthCm} cm
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#e4cfc0] bg-white p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                      Sábana Encimera Ideal
                    </p>
                    <p className="mt-1 font-display text-sm font-extrabold text-[#382216]">
                      {result.flatSheetWidthCm} × {result.flatSheetLengthCm} cm
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#765a49]">
                      Caída holgada sin destaparte
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#e4cfc0] bg-white p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                      Funda y Relleno Nórdico
                    </p>
                    <p className="mt-1 font-display text-sm font-extrabold text-[#382216]">
                      {result.duvetSizeES}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#765a49]">USA: {result.duvetSizeUS}</p>
                  </div>

                  <div className="rounded-2xl border border-[#e4cfc0] bg-white p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                      Almohadas y Fundas
                    </p>
                    <p className="mt-1 font-display text-sm font-extrabold text-[#382216]">
                      {result.pillowRecommendation}
                    </p>
                  </div>
                </div>

                {/* International Cross-Border Alert */}
                <div className="mt-3.5 rounded-2xl border border-[#e0bfa8] bg-[#eed0bc]/45 p-3.5 text-xs leading-relaxed text-[#4e3222]">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8f4925]">
                    ⚠️ Equivalencia Internacional (Amazon.es vs Amazon.com)
                  </p>
                  <p className="mt-1">{result.crossBorderAlert}</p>
                  {activePreset && (
                    <div className="mt-2 grid gap-1 border-t border-[#4e3222]/10 pt-2 text-[11px] sm:grid-cols-3">
                      <span>
                        <strong>ES:</strong> {activePreset.esEquivalent}
                      </span>
                      <span>
                        <strong>US:</strong> {activePreset.usEquivalent}
                      </span>
                      <span>
                        <strong>Latam:</strong> {activePreset.latamEquivalent}
                      </span>
                    </div>
                  )}
                </div>

                {/* Matched Fabric + Amazon Action */}
                <div className="mt-4 rounded-2xl border border-[#d6c2b4] bg-white p-4">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4b6b50]">
                    Tejido Recomendado para tu Perfil
                  </p>
                  <p className="mt-1 font-display text-base font-extrabold text-[#382216]">
                    {result.fabricTitle}
                  </p>
                  <p className="mt-1 text-xs text-[#664b3b]">{result.fabricReason}</p>
                  <p className="mt-2 text-xs font-semibold text-[#4e3222]">
                    Modelo destacado: <span className="text-[#b96d44]">{result.recommendedModelName}</span>
                  </p>

                  {storeRegion === "ES" && liveMatch?.price_display && (
                    <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-[#ebdcd0] bg-[#fcf7f3] p-2.5">
                      {(liveMatch.image_medium_url || liveMatch.image_large_url) && (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#ebdcd0] bg-white p-1">
                          <img
                            src={liveMatch.image_medium_url || liveMatch.image_large_url || ""}
                            alt={liveMatch.title || result.recommendedModelName}
                            loading="lazy"
                            className="max-h-10 max-w-10 object-contain"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-1.5">
                          <span className="font-display text-base font-black text-[#382216]">
                            {liveMatch.price_display}
                          </span>
                          {liveMatch.list_price_display &&
                            liveMatch.list_price_display !== liveMatch.price_display && (
                              <span className="text-[11px] text-[#8a6a58] line-through">
                                {liveMatch.list_price_display}
                              </span>
                            )}
                          {typeof liveMatch.savings_percentage === "number" &&
                            liveMatch.savings_percentage > 0 && (
                              <span className="rounded-full bg-[#1e6b3a] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                -{liveMatch.savings_percentage}%
                              </span>
                            )}
                          {liveMatch.in_stock && !liveMatch.is_out_of_stock && (
                            <span className="font-mono text-[10px] font-bold text-[#1e6b3a]">
                              ✓ En stock
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <AmazonButton
                      queryES={result.recommendedQueryES}
                      queryUS={result.recommendedQueryUS}
                      asinES={liveMatch?.asin}
                      overrideUrl={storeRegion === "ES" ? liveMatch?.detail_page_url : null}
                      region={storeRegion}
                      label="Ver sábanas de esta medida"
                      compact
                    />
                    <button
                      type="button"
                      onClick={() =>
                        openChat(
                          `Tengo un colchón de ${widthCm}x${lengthCm} cm y ${heightCm} cm de alto. ¿Qué juego de sábanas me recomiendas?`
                        )
                      }
                      className="rounded-full border border-[#d9c0ae] bg-[#faf2ec] px-3.5 py-2 text-xs font-bold text-[#4e3222] hover:border-[#4e3222] transition-colors cursor-pointer"
                    >
                      💬 Preguntar al asesor
                    </button>
                  </div>
                </div>
              </div>

              {/* Related published guides */}
              {result.relatedGuideSlugs.some((s) => publishedSet.has(s)) && (
                <div className="mt-4 border-t border-[#e4cfc0] pt-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                    Guías recomendadas para esta medida:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {result.relatedGuideSlugs
                      .filter((s) => publishedSet.has(s))
                      .map((slug) => (
                        <Link
                          key={slug}
                          href={`/${slug}/`}
                          className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#4e3222] border border-[#e4cfc0] hover:border-[#4e3222] transition-colors"
                        >
                          Leer guía →
                        </Link>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
