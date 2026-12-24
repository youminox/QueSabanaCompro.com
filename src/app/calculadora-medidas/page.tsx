import type { Metadata } from "next";
import Link from "next/link";
import SheetSizeSelector from "@/components/SheetSizeSelector";
import { getPublishedArticleIndex } from "@/lib/articles";
import { MATTRESS_PRESETS } from "@/lib/bed-sizing-data";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Medidas de Sábanas y Altura de Colchón | ${SITE_DOMAIN}`,
  description:
    "Calcula gratis qué talla de sábana bajera, fuelle (hasta 48 cm), encimera y funda nórdica corresponde a tu colchón según medidas de España, USA y Latinoamérica.",
  alternates: { canonical: `${SITE_URL}/calculadora-medidas/` },
  robots: { index: true, follow: true },
};

export default function CalculadoraMedidasPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <>
      <section className="juno-stage border-b border-[#e2c2ad] py-10 sm:py-14">
        <div className="wrap">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-[#6f503f]">
            <Link href="/" className="hover:text-[#382216]">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span className="font-bold text-[#382216]">Calculadora de Medidas</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-black text-[#382216] sm:text-5xl">
            Calculadora Interactiva de Medidas de Sábanas y Colchones
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5c4233]">
            Evita devoluciones por bajeras cortas o fundas nórdicas estrechas. Comprueba el tamaño
            exacto para camas individuales, 135, 150, 160, 180, 200 cm, Twin, Full, Queen, King y
            California King.
          </p>
        </div>
      </section>

      <SheetSizeSelector publishedSlugs={publishedSlugs} />

      <section className="wrap pb-16">
        <div className="rounded-3xl border border-[#e3cbb9] bg-white p-6 sm:p-8">
          <span className="eyebrow">Tabla Maestra de Referencia</span>
          <h2 className="mt-2 font-display text-2xl font-black text-[#382216] sm:text-3xl">
            Equivalencias Internacionales: España vs USA vs Latinoamérica
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#e3cbb9]">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#4e3222] text-white">
                  <th className="px-4 py-3 font-display font-bold">Medida / Talla</th>
                  <th className="px-4 py-3 font-display font-bold">Dimensiones (cm)</th>
                  <th className="px-4 py-3 font-display font-bold">Equivalente España</th>
                  <th className="px-4 py-3 font-display font-bold">Equivalente USA</th>
                  <th className="px-4 py-3 font-display font-bold">Equivalente Latam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efe0d5]">
                {MATTRESS_PRESETS.map((p, idx) => (
                  <tr key={p.id} className={idx % 2 === 0 ? "bg-white" : "bg-[#fcf8f5]"}>
                    <td className="px-4 py-3 font-bold text-[#382216]">{p.label}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#b96d44]">
                      {p.widthCm} × {p.lengthCm} cm
                    </td>
                    <td className="px-4 py-3 text-[#523b2e]">{p.esEquivalent}</td>
                    <td className="px-4 py-3 text-[#523b2e]">{p.usEquivalent}</td>
                    <td className="px-4 py-3 text-[#523b2e]">{p.latamEquivalent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
