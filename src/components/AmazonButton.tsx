"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkSpec {
  label?: string;
  compact?: boolean;
  showRegionToggle?: boolean;
  className?: string;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label = "Ver precio en Amazon",
  compact = false,
  showRegionToggle = true,
  className = "",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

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

  const href = buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored"
        data-magnetic=""
        className={`btn-pill btn-espresso shine ${
          compact ? "!px-4 !py-2.5 text-xs" : "text-sm"
        }`}
      >
        <span>{label}</span>
        <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
          {region === "ES" ? "ES" : "US"}
        </span>
      </a>
      {showRegionToggle && (
        <button
          type="button"
          onClick={() => setUserAmazonRegion(region === "ES" ? "US" : "ES")}
          className="rounded-full border border-[#d9c0ae] bg-white px-2.5 py-1.5 font-mono text-[10px] font-bold text-[#6e5241] hover:border-[#4e3222] hover:text-[#4e3222] transition-colors cursor-pointer"
          title="Cambiar tienda de Amazon entre España y USA/Latinoamérica"
        >
          {region === "ES" ? "🌎 Ver en Amazon.com" : "🇪🇸 Ver en Amazon.es"}
        </button>
      )}
    </div>
  );
}
