import Link from "next/link";

export default function JunoHero({
  publishedCount,
  featuredPhotoUrl,
}: {
  publishedCount: number;
  featuredPhotoUrl?: string | null;
}) {
  return (
    <section className="juno-stage border-b border-[#e2c2ad] pt-8 pb-10 sm:pt-10 sm:pb-12">
      <div className="wrap relative z-10">
        {/* Top Monumental Organic Wordmark (Juno style) */}
        <div className="text-center">
          <p className="juno-wordmark select-none text-[2.6rem] tracking-[-0.06em] text-[#4e3222] sm:text-[4.2rem] lg:text-[5.2rem]">
            quesabana
          </p>
        </div>

        {/* Asymmetric Centerpiece: Orbital White Ring + Tilted Visual + Right Editorial Stack */}
        <div className="mt-4 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left / Center-Left: Orbital Ring + 3 Circular White Stat Bubbles + Tilted Visual */}
          <div className="relative mx-auto flex w-full max-w-[490px] items-center justify-center py-6 lg:col-span-6 lg:py-8">
            {/* Handwritten top-left callout + curved arrow */}
            <div className="pointer-events-none absolute -top-1 left-2 z-20 hidden sm:block">
              <p className="juno-hand -rotate-6 text-xl font-bold text-[#4e3222]">
                Tejido real.
                <br />
                Medida exacta.
              </p>
              <svg
                width="44"
                height="36"
                viewBox="0 0 44 36"
                fill="none"
                className="ml-6 mt-1 text-[#4e3222]"
                aria-hidden="true"
              >
                <path
                  d="M6 3C8 15 16 24 34 27M34 27L26 21M34 27L27 33"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Thick Crisp White Circular Ring Arc */}
            <div className="relative flex h-[300px] w-[300px] items-center justify-center rounded-full border-[14px] border-white sm:h-[360px] sm:w-[360px] sm:border-[18px]">
              {/* 3 Orbiting Circular White Stat Bubbles along left arc */}
              <div className="absolute -left-5 top-5 z-20 flex h-[78px] w-[78px] flex-col items-center justify-center rounded-full bg-white text-center shadow-sm sm:-left-9 sm:h-[88px] sm:w-[88px]">
                <span className="font-display text-lg font-black leading-none text-[#4e3222] sm:text-xl">
                  400
                </span>
                <span className="mt-0.5 text-[10px] font-semibold leading-tight text-[#765a49]">
                  Hilos reales
                </span>
              </div>

              <div className="absolute -left-8 top-1/2 z-20 flex h-[78px] w-[78px] -translate-y-1/2 flex-col items-center justify-center rounded-full bg-white text-center shadow-sm sm:-left-12 sm:h-[88px] sm:w-[88px]">
                <span className="font-display text-lg font-black leading-none text-[#4e3222] sm:text-xl">
                  45 cm
                </span>
                <span className="mt-0.5 text-[10px] font-semibold leading-tight text-[#765a49]">
                  Fuelle máx.
                </span>
              </div>

              <div className="absolute -left-3 bottom-4 z-20 flex h-[78px] w-[78px] flex-col items-center justify-center rounded-full bg-white text-center shadow-sm sm:-left-6 sm:h-[88px] sm:w-[88px]">
                <span className="font-display text-lg font-black leading-none text-[#4e3222] sm:text-xl">
                  ES·US
                </span>
                <span className="mt-0.5 text-[10px] font-semibold leading-tight text-[#765a49]">
                  Tallas exactas
                </span>
              </div>

              {/* Centerpiece Tilted Floating Bedding Card */}
              <div className="juno-float relative z-10 w-[210px] overflow-hidden rounded-[2rem] border-4 border-white bg-[#faf2ec] shadow-[0_26px_50px_-24px_rgba(56,34,22,0.52)] sm:w-[245px]">
                {featuredPhotoUrl ? (
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f4e2d5]">
                    <img
                      src={featuredPhotoUrl}
                      alt="Juegos de sábanas de algodón percal, satén y bambú doblados con textura real"
                      width={840}
                      height={560}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#382216]/90 via-[#382216]/45 to-transparent p-4 text-white">
                      <p className="juno-wordmark text-lg text-white">quesabana</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#eed0bc]">
                        Algodón · Bambú · Lino · Satén
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex aspect-[4/5] flex-col justify-between bg-gradient-to-b from-[#f6e4d7] via-[#eed0bc] to-[#e1b79b] p-5 text-[#4e3222]">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                        Guía Textil
                      </span>
                      <span className="text-lg">🛏️</span>
                    </div>
                    {/* Folded sheet stack vector visual */}
                    <div className="my-auto space-y-2 py-3">
                      <div className="h-7 rounded-xl bg-white shadow-xs" />
                      <div className="h-7 rounded-xl bg-[#faf2ec] shadow-xs" />
                      <div className="h-7 rounded-xl bg-[#d8b49b] shadow-xs" />
                      <div className="h-7 rounded-xl bg-[#4b6b50]/25 border border-[#4b6b50]/30" />
                    </div>
                    <div>
                      <p className="juno-wordmark text-xl text-white drop-shadow-xs">quesabana</p>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4e3222]">
                        Medidas + Tejidos Reales
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Editorial Column: Bicolor Condensed Headline + Squiggle + Espresso Pill CTA */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <h1 className="juno-condensed text-[3.4rem] font-extrabold tracking-tight sm:text-[4.6rem] lg:text-[5.2rem]">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(78,50,34,0.12)]">
                MEDIDA EXACTA
              </span>
              <span className="block text-[#4e3222]">TEJIDO REAL</span>
              <span className="block text-[#4e3222]">MEJOR DESCANSO</span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#4e3222]/90 sm:text-lg lg:mx-0">
              Calcula en segundos qué talla de sábana bajera, fuelle y funda nórdica necesita tu
              colchón según su ancho, largo y altura. Compara{" "}
              <strong>algodón percal, satén, bambú, Tencel, lino, edredones y almohadas</strong>{" "}
              reales de Amazon sin equivocarte de medida.
            </p>

            {/* Playful white hand-drawn squiggle divider (Juno signature) */}
            <div className="mt-3 flex justify-center lg:justify-start" aria-hidden="true">
              <svg width="136" height="14" viewBox="0 0 136 14" fill="none">
                <path
                  d="M2 8C16 2 28 12 44 6C60 0 72 12 88 6C104 0 118 11 134 5"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#selector-medidas"
                data-magnetic=""
                className="btn-pill btn-espresso shine text-sm"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-xs">
                  →
                </span>
                <span>Calcular mi medida exacta</span>
              </a>
              <a
                href="#analisis-destacados"
                data-magnetic=""
                className="btn-pill btn-white text-sm"
              >
                <span>Ver comparativas con fotos</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Floating Dock Bar (Juno signature) */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#4e3222]/10 pt-5">
          {/* Left: 3 circular dark-espresso badges */}
          <div className="hidden items-center gap-2 sm:flex">
            <span
              title="Medidas España y Latam/USA"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4e3222] text-xs font-bold text-white"
            >
              📐
            </span>
            <span
              title="Fibras naturales y frescas"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4e3222] text-xs font-bold text-white"
            >
              🌿
            </span>
            <span
              title={`${publishedCount} guías activas hoy`}
              className="flex h-9 items-center justify-center rounded-full bg-[#4e3222] px-3 font-mono text-[11px] font-bold text-white"
            >
              {publishedCount} guías activas
            </span>
          </div>

          {/* Center: Soft toasted peach pill anchor tabs */}
          <div className="mx-auto flex flex-wrap items-center justify-center gap-2 sm:mx-0">
            <a
              href="#selector-medidas"
              className="rounded-full bg-[#e4beaa] px-4 py-1.5 text-xs font-bold text-[#4e3222] hover:bg-white transition-colors"
            >
              Medidas
            </a>
            <a
              href="#como-elegir"
              className="rounded-full bg-[#e4beaa] px-4 py-1.5 text-xs font-bold text-[#4e3222] hover:bg-white transition-colors"
            >
              Por qué importa
            </a>
            <a
              href="#elige-tejido"
              className="rounded-full bg-[#e4beaa] px-4 py-1.5 text-xs font-bold text-[#4e3222] hover:bg-white transition-colors"
            >
              Tejidos
            </a>
            <a
              href="#analisis-destacados"
              className="rounded-full bg-[#e4beaa] px-4 py-1.5 text-xs font-bold text-[#4e3222] hover:bg-white transition-colors"
            >
              Rankings
            </a>
          </div>

          {/* Right: Crisp White Pill CTA with circular dark arrow */}
          <Link
            href="/guias/"
            className="mx-auto inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-2 pr-4 text-xs font-extrabold text-[#4e3222] shadow-xs hover:bg-[#382216] hover:text-white transition-colors sm:mx-0"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4e3222] text-xs text-white">
              →
            </span>
            <span>Explorar todo</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
