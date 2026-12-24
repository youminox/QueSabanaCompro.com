import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-20 text-center">
      <p className="juno-hand text-3xl font-bold text-[#b96d44]">Página no encontrada</p>
      <h1 className="mt-2 font-display text-4xl font-black text-[#382216] sm:text-5xl">
        No encontramos esa medida o guía
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-[#6b5040]">
        Puede que el enlace haya cambiado. Usa nuestra calculadora interactiva o explora las
        categorías activas de QueSabanaCompro.com.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-pill btn-espresso text-xs">
          Volver al inicio
        </Link>
        <Link href="/calculadora-medidas/" className="btn-pill btn-white text-xs">
          📐 Abrir Calculadora de Medidas
        </Link>
      </div>
    </section>
  );
}
