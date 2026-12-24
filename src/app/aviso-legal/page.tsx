import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description: `Datos legales del titular, responsabilidad editorial y contacto oficial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <section className="wrap max-w-4xl py-12 sm:py-16">
      <nav aria-label="Migas de pan" className="font-mono text-xs text-[#765a49]">
        <Link href="/">Inicio</Link> /{" "}
        <span className="font-bold text-[#382216]">Aviso Legal y Contacto</span>
      </nav>
      <h1 className="mt-4 font-display text-3xl font-black text-[#382216] sm:text-4xl">
        Aviso Legal y Contacto
      </h1>

      <div className="linen-card prose-qsc mt-8 p-6 sm:p-9">
        <h2>Datos identificativos del titular</h2>
        <ul>
          <li>
            <strong>Sitio web:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Propietario legal:</strong>{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#b96d44] underline">
              {LEGAL_OWNER.name}
            </Link>
          </li>
          <li>
            <strong>Domicilio:</strong> {LEGAL_OWNER.address}
          </li>
          <li>
            <strong>Correo electrónico de contacto:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b96d44] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
        </ul>
        <h2>Contacto editorial y soporte</h2>
        <p>
          Para consultas sobre nuestras guías de medidas de sábanas, solicitudes legales, aviso de
          afiliados o colaboraciones editoriales, escríbenos directamente a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b96d44] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
