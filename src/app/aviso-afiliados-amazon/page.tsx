import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description:
    "Información oficial sobre la participación de QueSabanaCompro.com en el Programa de Afiliados de Amazon en España (Amazon.es) y USA/Latinoamérica (Amazon.com).",
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="wrap max-w-4xl py-12 sm:py-16">
      <nav aria-label="Migas de pan" className="font-mono text-xs text-[#765a49]">
        <Link href="/">Inicio</Link> /{" "}
        <span className="font-bold text-[#382216]">Aviso de Afiliados de Amazon</span>
      </nav>
      <h1 className="mt-4 font-display text-3xl font-black text-[#382216] sm:text-4xl">
        Aviso de Afiliados de Amazon
      </h1>

      <div className="linen-card prose-qsc mt-8 p-6 sm:p-9">
        <p>
          <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#b96d44] underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          (domiciliado en {LEGAL_OWNER.address}, correo electrónico {LEGAL_OWNER.email}), participa
          en el Programa de Afiliados de Amazon EU (Amazon.es) y en el Programa de Afiliados de
          Amazon Services LLC (Amazon.com), programas de publicidad diseñados para ofrecer a sitios
          web un modo de obtener comisiones por publicidad mediante enlaces a Amazon.es y
          Amazon.com.
        </p>
        <h2>Declaración obligatoria</h2>
        <p>
          <strong>
            En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que
            cumplen los requisitos aplicables.
          </strong>
        </p>
        <h2>Sin coste adicional para el usuario</h2>
        <p>
          El precio de los productos en Amazon es exactamente el mismo accedas desde nuestros
          enlaces o directamente desde la tienda. Todos los enlaces comerciales hacia Amazon
          incluyen el atributo <code>rel=&quot;nofollow sponsored&quot;</code> en cumplimiento de
          las directrices de transparencia de Google y del Acuerdo Operativo de Amazon Afiliados.
        </p>
        <h2>Precios y disponibilidad</h2>
        <p>
          Los precios, disponibilidad de tallas y colores de sábanas, edredones, almohadas y
          protectores son gestionados directamente por Amazon y pueden variar en cualquier momento
          sin previo aviso.
        </p>
      </div>
    </section>
  );
}
