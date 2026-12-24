import Link from "next/link";

const FABRICS = [
  {
    key: "percal",
    handLabel: "Percal Crujiente",
    title: "ALGODÓN PERCAL",
    subtitle: "200–300 Hilos · Mate y fresco",
    desc: "Tacto limpio de camisa recién planchada. Transpira de maravilla todo el año y gana suavidad en cada lavado.",
    tint: "from-[#f7e9dc] to-[#eed0bc]",
    accent: "bg-[#4e3222] text-white",
    href: "/categoria/sabanas-algodon-hilos/",
    elevated: false,
  },
  {
    key: "bambu",
    handLabel: "Favorito Calurosos",
    title: "BAMBÚ & TENCEL",
    subtitle: "Efecto frío · Secado rápido",
    desc: "Caída fluida y sedosa con termorregulación botánica superior. El aliado definitivo contra la sudoración nocturna.",
    tint: "from-[#dce8dd] to-[#c4dac6]",
    accent: "bg-[#4b6b50] text-white",
    href: "/categoria/sabanas-bambu-lino-seda/",
    elevated: true,
  },
  {
    key: "invierno",
    handLabel: "Abrigo & Lujo",
    title: "SATÉN & FRANELA",
    subtitle: "400–600 TC / 170 GSM",
    desc: "Sensación envolvente y cálida al meterse en la cama, perfecta para entretiempo, invierno y estética hotel 5 estrellas.",
    tint: "from-[#f4dfd2] to-[#e4bea7]",
    accent: "bg-[#b96d44] text-white",
    href: "/categoria/sabanas-invierno-microfibra-tallas/",
    elevated: false,
  },
];

export default function JunoFabricTrio() {
  return (
    <section id="elige-tejido" className="scroll-mt-20 bg-[#faf2ec] py-16 sm:py-24">
      <div className="wrap">
        {/* Juno Closing Header ("Peach, just the way you like it. What's your flavour?") */}
        <div className="mx-auto max-w-2xl text-center" data-reveal="">
          <h2 className="font-display text-3xl font-black tracking-tight text-[#4e3222] sm:text-5xl">
            Tu cama, justo como te gusta.
            <span className="mt-1 block text-[#cf9673]">¿Cuál es tu tejido ideal?</span>
          </h2>
        </div>

        {/* Symmetric 3-Fabric Showcase */}
        <div className="mt-12 grid items-end gap-6 md:grid-cols-3 lg:gap-8">
          {FABRICS.map((f) => (
            <div
              key={f.key}
              data-reveal=""
              className={`flex flex-col items-center ${f.elevated ? "md:-translate-y-4" : ""}`}
            >
              <p className="juno-hand mb-2 text-2xl font-bold text-[#4e3222]">{f.handLabel}</p>
              <svg
                width="28"
                height="24"
                viewBox="0 0 28 24"
                fill="none"
                className="mb-2 text-[#4e3222]"
                aria-hidden="true"
              >
                <path
                  d="M14 2C12 9 13 15 15 21M15 21L9 16M15 21L20 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <Link
                href={f.href}
                className={`group flex w-full flex-col justify-between rounded-[2rem] border border-[#e3cbb9] bg-gradient-to-b p-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${f.tint} ${
                  f.elevated ? "min-h-[340px] ring-2 ring-[#4e3222]/15" : "min-h-[300px]"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${f.accent}`}
                  >
                    {f.subtitle}
                  </span>
                  <h3 className="juno-condensed mt-5 text-4xl font-extrabold text-[#382216]">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4e3222]/90">{f.desc}</p>
                </div>

                <span className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#4e3222] shadow-xs group-hover:bg-[#4e3222] group-hover:text-white transition-colors">
                  <span>Explorar comparativas</span>
                  <span>→</span>
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
