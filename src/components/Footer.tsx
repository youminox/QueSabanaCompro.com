import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#e5cfc0] bg-[#382216] text-[#ead8cb]">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="juno-wordmark text-xl text-white">
              {SITE_DOMAIN}
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#d7beae]">
              Guía independiente en español para España y Latinoamérica especializada en medidas de
              sábanas, altura de colchón, tejidos textiles, edredones, almohadas y protectores de
              colchón disponibles en Amazon.
            </p>
            <p className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-[#d7beae]">
              En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que
              cumplen los requisitos aplicables sin ningún coste adicional para ti.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#eed0bc]">
              Categorías del Dormitorio
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/categoria/${c.id}/`}
                    className="text-[#ead8cb] hover:text-white transition-colors"
                  >
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#eed0bc]">
              Herramientas y Guías
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link
                  href="/calculadora-medidas/"
                  className="text-[#ead8cb] hover:text-white transition-colors"
                >
                  Selector Interactivo de Medidas de Sábanas
                </Link>
              </li>
              <li>
                <Link href="/buscador/" className="text-[#ead8cb] hover:text-white transition-colors">
                  Buscador de Guías y Modelos
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="text-[#ead8cb] hover:text-white transition-colors">
                  Índice Completo de Guías y Rankings
                </Link>
              </li>
              <li>
                <Link
                  href="/sobre-nosotros/"
                  className="text-[#ead8cb] hover:text-white transition-colors"
                >
                  Sobre Nosotros y Metodología Editorial
                </Link>
              </li>
              <li>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="text-[#ead8cb] hover:text-white transition-colors"
                >
                  Propietario y Responsable Editorial
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#eed0bc]">
              Transparencia y Legal
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link
                  href="/aviso-afiliados-amazon/"
                  className="text-[#ead8cb] hover:text-white transition-colors"
                >
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidad/"
                  className="text-[#ead8cb] hover:text-white transition-colors"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terminos-y-condiciones/"
                  className="text-[#ead8cb] hover:text-white transition-colors"
                >
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link
                  href="/aviso-legal/"
                  className="text-[#ead8cb] hover:text-white transition-colors"
                >
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
            <p className="mt-4 font-mono text-[11px] text-[#d7beae]">
              Contacto:{" "}
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="text-[#eed0bc] hover:underline"
              >
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-[#d7beae] sm:flex-row sm:text-left">
          <p>
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-bold text-white underline decoration-[#eed0bc]/70 underline-offset-4 hover:text-[#eed0bc] transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p className="font-mono text-[11px] text-[#c7a995]">
            © {new Date().getFullYear()} {SITE_DOMAIN} · Lima, Perú
          </p>
        </div>
      </div>
    </footer>
  );
}
