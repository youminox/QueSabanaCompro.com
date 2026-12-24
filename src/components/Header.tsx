"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonStoreRegion>;
      if (custom?.detail === "ES" || custom?.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener("qsc-region-change", handler);
    return () => window.removeEventListener("qsc-region-change", handler);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5cfc0]/80 bg-[#faf2ec]/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#4e3222] hover:opacity-90 transition-opacity"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4e3222] text-sm font-black text-[#eed0bc]">
            QS
          </span>
          <span className="juno-wordmark text-xl tracking-tight text-[#4e3222]">
            quesabana<span className="text-[#b96d44]">compro</span>
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href="/calculadora-medidas/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#4e3222] hover:bg-[#eed0bc]/60 transition-colors"
          >
            📐 Calculadora de Medidas
          </Link>
          <Link
            href="/categoria/sabanas-algodon-hilos/"
            className="rounded-full px-3.5 py-2 text-xs font-semibold text-[#5f4333] hover:bg-[#eed0bc]/60 hover:text-[#4e3222] transition-colors"
          >
            Algodón
          </Link>
          <Link
            href="/categoria/sabanas-bambu-lino-seda/"
            className="rounded-full px-3.5 py-2 text-xs font-semibold text-[#5f4333] hover:bg-[#eed0bc]/60 hover:text-[#4e3222] transition-colors"
          >
            Bambú y Lino
          </Link>
          <Link
            href="/categoria/edredones-fundas-nordicas-mantas/"
            className="rounded-full px-3.5 py-2 text-xs font-semibold text-[#5f4333] hover:bg-[#eed0bc]/60 hover:text-[#4e3222] transition-colors"
          >
            Edredones
          </Link>
          <Link
            href="/categoria/almohadas-fundas-descanso/"
            className="rounded-full px-3.5 py-2 text-xs font-semibold text-[#5f4333] hover:bg-[#eed0bc]/60 hover:text-[#4e3222] transition-colors"
          >
            Almohadas
          </Link>
          <Link
            href="/guias/"
            className="rounded-full px-3.5 py-2 text-xs font-semibold text-[#5f4333] hover:bg-[#eed0bc]/60 hover:text-[#4e3222] transition-colors"
          >
            Todas las Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUserAmazonRegion(region === "ES" ? "US" : "ES")}
            className="hidden rounded-full border border-[#dec4b2] bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-[#4e3222] hover:border-[#4e3222] sm:inline-flex cursor-pointer"
            title="Cambiar tienda Amazon"
          >
            {region === "ES" ? "🇪🇸 Amazon.es" : "🌎 Amazon.com"}
          </button>
          <button
            type="button"
            onClick={() => openChat()}
            className="rounded-full bg-[#4e3222] px-3.5 py-2 font-display text-xs font-bold text-white hover:bg-[#382216] transition-colors cursor-pointer"
          >
            💬 Asesor
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dec4b2] bg-white text-sm text-[#4e3222] lg:hidden cursor-pointer"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e5cfc0] bg-[#faf2ec] px-5 py-4 lg:hidden">
          <div className="grid gap-2 text-sm font-semibold">
            <Link
              href="/calculadora-medidas/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-[#eed0bc] px-3.5 py-2.5 text-[#4e3222]"
            >
              📐 Selector de Medidas y Altura de Colchón
            </Link>
            <Link
              href="/categoria/sabanas-algodon-hilos/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2 text-[#4e3222] hover:bg-white"
            >
              🧵 Algodón, Percal y Satén
            </Link>
            <Link
              href="/categoria/sabanas-bambu-lino-seda/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2 text-[#4e3222] hover:bg-white"
            >
              🌿 Bambú, Tencel, Lino y Seda
            </Link>
            <Link
              href="/categoria/sabanas-invierno-microfibra-tallas/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2 text-[#4e3222] hover:bg-white"
            >
              ❄️ Invierno, Microfibra y Colchón Alto
            </Link>
            <Link
              href="/categoria/edredones-fundas-nordicas-mantas/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2 text-[#4e3222] hover:bg-white"
            >
              🛌 Edredones, Nórdicos y Mantas
            </Link>
            <Link
              href="/categoria/almohadas-fundas-descanso/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2 text-[#4e3222] hover:bg-white"
            >
              ☁️ Almohadas y Fundas
            </Link>
            <Link
              href="/categoria/protectores-toppers-colchon/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2 text-[#4e3222] hover:bg-white"
            >
              🛡️ Protectores y Toppers
            </Link>
            <Link
              href="/guias/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2 text-[#4e3222] hover:bg-white"
            >
              📚 Todas las Guías y Rankings
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
