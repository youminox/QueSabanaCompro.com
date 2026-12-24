import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos, medimos y evaluamos sábanas, tejidos, edredones, almohadas y protectores de colchón en QueSabanaCompro.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <section className="wrap max-w-4xl py-12 sm:py-16">
      <nav aria-label="Migas de pan" className="font-mono text-xs text-[#765a49]">
        <Link href="/">Inicio</Link> / <span className="font-bold text-[#382216]">Sobre Nosotros</span>
      </nav>
      <h1 className="mt-4 font-display text-3xl font-black text-[#382216] sm:text-5xl">
        Sobre {SITE_DOMAIN} y Nuestra Metodología Editorial
      </h1>

      <div className="linen-card prose-qsc mt-8 p-6 sm:p-9">
        <p>
          <strong>{SITE_DOMAIN}</strong> es una guía independiente en español dirigida a compradores
          de España, Estados Unidos y Latinoamérica, operada legalmente por{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#b96d44] underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          desde {LEGAL_OWNER.address}.
        </p>

        <h2>Cómo investigamos y evaluamos cada producto</h2>
        <ul>
          <li>
            <strong>Verificación de fibra y tejido real:</strong> contrastamos la composición exacta
            (algodón 100% fibra larga vs polialgodón vs microfibra cepillada, viscosa vs lyocell de
            bambú, Tencel y momme real de seda) para desmontar reclamos inflados de «1800 hilos».
          </li>
          <li>
            <strong>Ajuste de medidas y altura de colchón:</strong> comprobamos la profundidad real
            del bolsillo elástico (28 cm estándar vs 35–45 cm Deep Pocket) y las diferencias entre
            camas españolas (90, 105, 135, 150, 160, 180, 200 cm), USA (Twin, Full, Queen, King,
            Cal King) y Latinoamérica (1, 1.5, 2 plazas y King 2×2).
          </li>
          <li>
            <strong>Resistencia a lavados y transpirabilidad:</strong> analizamos miles de reseñas
            verificadas en Amazon sobre encogimiento, formación de bolitas (pilling), retención de
            calor nocturno y durabilidad del elástico tras meses de uso real.
          </li>
          <li>
            <strong>Independencia editorial:</strong> ninguna marca paga por aparecer en nuestros
            rankings. Nos financiamos mediante enlaces de afiliado de Amazon y publicidad de Google
            AdSense sin coste extra para el lector.
          </li>
        </ul>

        <h2>Contacto y correcciones</h2>
        <p>
          Si detectas un cambio de especificación en algún modelo o quieres proponer un análisis,
          escríbenos a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b96d44] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
