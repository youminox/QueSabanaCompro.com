import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones | ${SITE_DOMAIN}`,
  description: `Términos y condiciones de uso de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="wrap max-w-4xl py-12 sm:py-16">
      <nav aria-label="Migas de pan" className="font-mono text-xs text-[#765a49]">
        <Link href="/">Inicio</Link> /{" "}
        <span className="font-bold text-[#382216]">Términos y Condiciones</span>
      </nav>
      <h1 className="mt-4 font-display text-3xl font-black text-[#382216] sm:text-4xl">
        Términos y Condiciones de Uso
      </h1>

      <div className="linen-card prose-qsc mt-8 p-6 sm:p-9">
        <h2>1. Titularidad</h2>
        <p>
          El presente sitio web (<strong>{SITE_DOMAIN}</strong>) pertenece a{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, con correo
          electrónico oficial {LEGAL_OWNER.email}.
        </p>
        <h2>2. Naturaleza informativa</h2>
        <p>
          Las calculadoras de medidas, guías textiles, tablas comparativas y respuestas del chat
          tienen carácter informativo y orientativo. Recomendamos confirmar siempre las dimensiones
          exactas en centímetros y la etiqueta de cuidado de cada fabricante antes de finalizar una
          compra en Amazon.
        </p>
        <h2>3. Propiedad intelectual</h2>
        <p>
          Los textos, herramientas interactivas, tablas estructuradas y elementos originales de{" "}
          {SITE_DOMAIN} están protegidos por la normativa de propiedad intelectual. Las marcas
          comerciales mencionadas en comparativas pertenecen a sus respectivos propietarios.
        </p>
        <h2>4. Responsabilidad en compras externas</h2>
        <p>
          {SITE_DOMAIN} no vende productos directamente ni gestiona cobros, envíos o garantías.
          Cualquier compra realizada a través de enlaces de afiliado se formaliza directamente con
          Amazon.es o Amazon.com.
        </p>
      </div>
    </section>
  );
}
