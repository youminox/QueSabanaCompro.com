import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a Carlos Eden Lingan Borja (Charlie Lingan), propietario legal, fundador y director editorial de QueSabanaCompro.com, nuestra misión en ropa de cama y contacto oficial.",
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Fundador de ${SITE_DOMAIN}`,
    description:
      "Identidad oficial del propietario legal y responsable editorial de QueSabanaCompro.com, trayectoria profesional y contacto directo.",
  },
  robots: { index: true, follow: true },
};

const ownerProfileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: CANONICAL_URL,
  name: `Carlos Eden Lingan Borja — Propietario y Director Editorial de ${SITE_DOMAIN}`,
  inLanguage: "es",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Propietario Legal y Director Editorial",
    description:
      "Emprendedor digital y responsable editorial de QueSabanaCompro.com, impulsor de proyectos empresariales como You Minox, Venzzio y Proflimsa.",
  },
};

const VENTURES = [
  {
    name: "You Minox",
    focus: "Comercio electrónico especializado y posicionamiento de marca",
    detail:
      "Experiencia directa en desarrollo de catálogo especializado, logística comercial y guías prácticas orientadas a resolver dudas reales del comprador.",
  },
  {
    name: "Venzzio",
    focus: "Desarrollo de marca propia y control de calidad",
    detail:
      "Proyecto centrado en propuesta de valor, validación de especificaciones técnicas de producto y experiencia de usuario consistente.",
  },
  {
    name: "Proflimsa",
    focus: "Gestión empresarial y soluciones profesionales",
    detail:
      "Trayectoria operativa en suministro confiable, atención corporativa y rigor administrativo en entornos de alta exigencia.",
  },
];

export default function OwnerProfilePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerProfileSchema) }}
      />

      {/* Hero Band */}
      <section className="juno-stage border-b border-[#e2c2ad] py-14 sm:py-20">
        <div className="wrap relative z-10">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-[#6f503f]">
            <Link href="/" className="hover:text-[#382216]">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span className="font-bold text-[#382216]">Carlos Eden Lingan Borja</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#4e3222] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                <span>Titularidad Oficial Verificada</span>
                <span>·</span>
                <span>Transparencia E-E-A-T</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#382216] sm:text-5xl">
                CARLOS EDEN LINGAN BORJA{" "}
                <span className="mt-1.5 block text-xl font-bold text-[#9c522c] sm:text-2xl">
                  Fundador, Propietario Legal y Responsable Editorial de {SITE_DOMAIN}
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52392b]">
                Esta página acredita de forma transparente la titularidad legal y la dirección
                editorial de <strong className="text-[#382216]">{SITE_DOMAIN}</strong>, cumpliendo
                estrictamente las directrices E-E-A-T de Google, los requisitos de revisión de
                Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-[#dfcab9] bg-white p-5 shadow-xs">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b96d44]">
                  Datos del Propietario
                </p>
                <dl className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#f1e4da] pb-2">
                    <dt className="text-[#765a49]">Propietario legal</dt>
                    <dd className="text-right font-bold text-[#382216]">{LEGAL_OWNER.name}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#f1e4da] pb-2">
                    <dt className="text-[#765a49]">Nombre público</dt>
                    <dd className="text-right font-semibold text-[#382216]">Charlie Lingan</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#f1e4da] pb-2">
                    <dt className="text-[#765a49]">Domicilio</dt>
                    <dd className="text-right text-[#4e3222]">{LEGAL_OWNER.address}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[#765a49]">Correo oficial</dt>
                    <dd className="text-right">
                      <a
                        href={`mailto:${LEGAL_OWNER.email}`}
                        className="font-mono font-bold text-[#b96d44] underline underline-offset-2 hover:text-[#382216]"
                      >
                        {LEGAL_OWNER.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="wrap py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="linen-card p-6 sm:p-8" data-reveal="">
              <span className="inline-block rounded-full bg-[#eed0bc] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#4e3222]">
                Propósito del proyecto
              </span>
              <h2 className="mt-3 font-display text-2xl font-black text-[#382216] sm:text-3xl">
                Por qué creamos {SITE_DOMAIN} para ayudarte a elegir sábanas sin equivocarte
              </h2>
              <div className="prose-qsc mt-4">
                <p>
                  Comprar ropa de cama online suele terminar en la misma frustración: sábanas
                  bajeras que se sueltan de las esquinas porque nadie advirtió la altura real del
                  colchón, etiquetas engañosas de «1800 hilos» en microfibra sintética que dan
                  calor, o confusiones constantes entre tallas de España (135, 150, 160, 180 cm),
                  Estados Unidos (Twin, Full, Queen, King) y Latinoamérica (1.5 plazas, 2 plazas,
                  King 2×2).
                </p>
                <p>
                  Creamos <strong>{SITE_DOMAIN}</strong> con una misión sencilla y honesta: ayudar
                  a los lectores hispanohablantes a descansar mejor y ahorrar devoluciones mediante
                  nuestro{" "}
                  <Link href="/calculadora-medidas/" className="font-bold text-[#b96d44] underline">
                    selector interactivo de medidas de sábanas y altura de colchón
                  </Link>
                  , guías claras sobre tejidos (algodón percal, satén, bambú, Tencel, lino y seda),
                  protocolos reales de lavado y comparativas honestas de marcas y modelos
                  disponibles en Amazon.
                </p>
                <p className="mb-0">
                  Cada análisis detalla composición real, transpirabilidad, profundidad del bolsillo
                  elástico y pros y contras sin maquillaje comercial, para que elijas lo que de
                  verdad encaja con tu cama y tu forma de dormir.
                </p>
              </div>
            </div>

            <div className="linen-card p-6 sm:p-8" data-reveal="">
              <span className="inline-block rounded-full bg-[#e7f3e8] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#35553a]">
                Trayectoria y Respaldo
              </span>
              <h2 className="mt-3 font-display text-2xl font-black text-[#382216] sm:text-3xl">
                Trayectoria empresarial de Charlie Lingan y proyectos respaldados
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#523b2e]">
                Detrás de la estructura técnica y editorial de {SITE_DOMAIN} existe experiencia
                operativa real en comercio electrónico, evaluación de producto y gestión empresarial
                desde Lima, Perú. Como referencia profesional, impulso y dirijo iniciativas
                empresariales consolidadas en distintos verticales:
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {VENTURES.map((v) => (
                  <div
                    key={v.name}
                    className="rounded-2xl border border-[#ebdcd0] bg-[#faf2ec] p-4"
                  >
                    <p className="font-display text-base font-black text-[#382216]">{v.name}</p>
                    <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#b96d44]">
                      {v.focus}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#5c4335]">{v.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="linen-card p-6 sm:p-7" data-reveal="">
              <span className="inline-block rounded-full bg-[#eed0bc] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#4e3222]">
                Contacto Directo
              </span>
              <h2 className="mt-3 font-display text-xl font-black text-[#382216]">
                ¿Tienes dudas o consultas sobre una medida o guía?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#523b2e]">
                Si tienes alguna duda sobre las medidas de tu colchón, deseas reportar una mejora en
                alguna comparativa o quieres contactar directamente con la administración legal y
                editorial de {SITE_DOMAIN}, puedes escribirme directamente a:
              </p>
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="btn-pill btn-espresso mt-4 w-full text-xs"
              >
                ✉️ {LEGAL_OWNER.email}
              </a>
            </div>

            <div className="rounded-3xl border border-[#e2c2ad] bg-[#eed0bc]/55 p-6 sm:p-7" data-reveal="">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8f4925]">
                Web Oficial del Fundador
              </p>
              <h2 className="mt-2 font-display text-xl font-black text-[#382216]">
                Conoce más sobre mi trabajo en mi sitio personal
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4e3222]">
                Puedes consultar mi perfil profesional completo, trayectoria y red de proyectos
                editoriales directamente en mi web oficial{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-extrabold text-[#382216] underline decoration-[#4e3222] underline-offset-4 hover:text-[#b96d44]"
                >
                  charlielingan.com
                </a>
                .
              </p>
            </div>

            <div className="linen-card p-6" data-reveal="">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4b6b50]">
                Cumplimiento y Transparencia
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#523b2e]">
                <li>
                  • Titularidad legal verificable:{" "}
                  <strong className="text-[#382216]">{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}).
                </li>
                <li>
                  • Programa de Afiliados de Amazon (España y EE. UU./Latam) declarado de forma
                  visible en todas las páginas comerciales.
                </li>
                <li>
                  • Publicidad sujeta a las políticas de Google AdSense sin contenido engañoso.
                </li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                <Link href="/sobre-nosotros/" className="text-[#b96d44] underline">
                  Metodología Editorial
                </Link>
                <span>·</span>
                <Link href="/aviso-afiliados-amazon/" className="text-[#b96d44] underline">
                  Aviso de Afiliados
                </Link>
                <span>·</span>
                <Link href="/politica-de-privacidad/" className="text-[#b96d44] underline">
                  Privacidad
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
