import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description: `Política de privacidad, uso de cookies, Google AdSense, Amazon Afiliados y chat online de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="wrap max-w-4xl py-12 sm:py-16">
      <nav aria-label="Migas de pan" className="font-mono text-xs text-[#765a49]">
        <Link href="/">Inicio</Link> /{" "}
        <span className="font-bold text-[#382216]">Política de Privacidad</span>
      </nav>
      <h1 className="mt-4 font-display text-3xl font-black text-[#382216] sm:text-4xl">
        Política de Privacidad de {SITE_DOMAIN}
      </h1>

      <div className="linen-card prose-qsc mt-8 p-6 sm:p-9">
        <h2>1. Responsable del tratamiento</h2>
        <p>
          El sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, con correo
          electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b96d44] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <h2>2. Datos recopilados y finalidad</h2>
        <p>
          La navegación por {SITE_DOMAIN} y el uso del Selector Interactivo de Medidas no requieren
          registro ni entrega de datos personales identificativos. Si utilizas voluntariamente
          nuestro chat de asesoría online, almacenamos el historial anónimo de la conversación
          asociado a un identificador técnico de sesión para responder tus consultas sobre medidas
          y tejidos y mejorar la calidad editorial del sitio.
        </p>
        <h2>3. Publicidad (Google AdSense) y enlaces de afiliado (Amazon)</h2>
        <p>
          Este sitio muestra anuncios gestionados por Google AdSense, que pueden emplear cookies
          para mostrar publicidad relevante. Asimismo, incluimos enlaces de afiliado a Amazon.es y
          Amazon.com sujetos a las políticas de privacidad propias de Amazon una vez abandonas
          nuestro dominio.
        </p>
        <h2>4. Derechos del usuario</h2>
        <p>
          Puedes solicitar el acceso, rectificación o eliminación de cualquier consulta enviada por
          correo o chat escribiendo a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#b96d44] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
