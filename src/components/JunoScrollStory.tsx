import Link from "next/link";

const MARQUEE_ITEMS = [
  "Algodón Percal 200–300 Hilos",
  "Satén Peinado 400–600 Hilos",
  "Bambú & Tencel Cooling",
  "Lino Europeo Lavado",
  "Bolsillo Profundo 35–45 cm",
  "Equivalencias España · USA · Latam",
  "Protectores Impermeables Silenciosos",
  "Almohadas Cervicales Ajustables",
];

const STORY_CARDS = [
  {
    id: "frescura",
    title: "MÁS FRESCURA",
    copy: "Bambú, Tencel de eucalipto y percal de fibra larga que disipan el calor corporal y evacúan la humedad sin pegarse.",
    note: "por qué te despiertas sudando",
    doodle: "wave",
    tilt: "-rotate-2",
    side: "left",
    href: "/categoria/sabanas-bambu-lino-seda/",
  },
  {
    id: "fuelle",
    title: "FUELLE EXACTO",
    copy: "Sumamos +6 cm de remetido a la altura real de tu colchón y topper para que la bajera jamás se suelte de las esquinas.",
    note: "colchones altos 30–45 cm",
    doodle: "heart",
    tilt: "rotate-2",
    side: "right",
    href: "/categoria/sabanas-invierno-microfibra-tallas/",
  },
  {
    id: "hilos",
    title: "HILOS REALES",
    copy: "Desmontamos el mito de los «1800 hilos» de microfibra: entre 200 y 400 hilos de algodón real respiran mejor y duran más.",
    note: "calidad real vs marketing",
    doodle: "cross",
    tilt: "-rotate-1",
    side: "left",
    href: "/categoria/sabanas-algodon-hilos/",
  },
  {
    id: "proteccion",
    title: "CERO ÁCAROS",
    copy: "Protectores impermeables Tencel sin ruido plástico, lavado térmico a 60 °C y blanqueo seguro con percarbonato.",
    note: "higiene y larga vida útil",
    doodle: "zig",
    tilt: "rotate-2",
    side: "right",
    href: "/categoria/protectores-toppers-colchon/",
  },
];

function CardDoodle({ type }: { type: string }) {
  if (type === "heart") {
    return (
      <svg width="24" height="18" viewBox="0 0 24 18" fill="none" className="mx-auto my-2 text-[#4e3222]" aria-hidden="true">
        <path d="M12 15C12 15 4 10.2 4 5.8C4 3.4 5.9 2 8 2C9.7 2 11.1 3 12 4.3C12.9 3 14.3 2 16 2C18.1 2 20 3.4 20 5.8C20 10.2 12 15 12 15Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "cross") {
    return (
      <svg width="24" height="14" viewBox="0 0 24 14" fill="none" className="mx-auto my-2 text-[#4e3222]" aria-hidden="true">
        <path d="M4 3L20 11M20 3L4 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "zig") {
    return (
      <svg width="36" height="12" viewBox="0 0 36 12" fill="none" className="mx-auto my-2 text-[#4e3222]" aria-hidden="true">
        <path d="M2 9L8 3L14 9L20 3L26 9L34 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="36" height="12" viewBox="0 0 36 12" fill="none" className="mx-auto my-2 text-[#4e3222]" aria-hidden="true">
      <path d="M2 7C8 2 12 10 18 6C24 2 28 10 34 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function JunoScrollStory() {
  return (
    <div id="como-elegir" className="scroll-mt-20">
      {/* Curved / Tilted Espresso Marquee Bridge (Juno signature) */}
      <div className="relative -my-2 overflow-hidden py-6">
        <div className="-mx-4 -rotate-[1.4deg] bg-[#4e3222] py-4 text-white shadow-sm">
          <div className="marquee">
            {[0, 1].map((k) => (
              <div
                key={k}
                className="marquee-track font-display text-lg font-extrabold tracking-tight text-white sm:text-xl"
                aria-hidden={k === 1}
              >
                {MARQUEE_ITEMS.map((item) => (
                  <span key={item} className="flex items-center gap-4 whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-[#eed0bc]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Organic S-Curve White Ribbon Storytelling Section */}
      <section className="relative overflow-hidden bg-[#faf2ec] py-16 sm:py-24">
        {/* Continuous Thick White Organic S-Curve Path Behind Cards */}
        <svg
          viewBox="0 0 1200 760"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-95"
        >
          <path
            d="M-60 95 C 320 40, 960 150, 1140 310 C 1260 420, 120 480, 160 610 C 190 710, 820 740, 1260 680"
            stroke="#FFFFFF"
            strokeWidth="36"
            strokeLinecap="round"
          />
        </svg>

        <div className="wrap relative z-10">
          <div className="mx-auto max-w-2xl text-center" data-reveal="">
            <p className="juno-hand text-2xl font-bold text-[#4e3222]">
              Lo que de verdad importa al vestir tu cama
            </p>
            <h2 className="mt-1 font-display text-3xl font-black text-[#382216] sm:text-4xl">
              4 reglas textiles que evitan el 90% de las malas compras
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-12">
            {STORY_CARDS.map((card, i) => (
              <div
                key={card.id}
                data-reveal=""
                className={`relative flex flex-col ${
                  card.side === "right" ? "md:mt-10 md:items-end" : "md:items-start"
                }`}
              >
                <p className="juno-hand mb-2 text-lg font-bold text-[#765a49] -rotate-2">
                  {card.note} ↘
                </p>
                <Link
                  href={card.href}
                  className={`group block w-full max-w-[390px] rounded-[1.5rem] bg-[#ecc6af] p-7 text-center transition-transform duration-300 hover:rotate-0 hover:-translate-y-1.5 ${card.tilt}`}
                >
                  {/* Minimal white circular badge icon */}
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border-2 border-white text-sm font-bold text-white">
                    0{i + 1}
                  </div>
                  <h3 className="juno-condensed mt-4 text-4xl font-extrabold text-white">
                    {card.title}
                  </h3>
                  <CardDoodle type={card.doodle} />
                  <p className="text-sm leading-relaxed text-[#4e3222]">{card.copy}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#382216] group-hover:underline">
                    Ver análisis del cluster →
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
