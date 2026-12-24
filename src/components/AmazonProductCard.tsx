import AmazonButton from "@/components/AmazonButton";
import type { ArticleProduct } from "@/lib/types";

export default function AmazonProductCard({
  product,
  rank,
  compact = false,
}: {
  product: ArticleProduct;
  rank?: number;
  compact?: boolean;
}) {
  return (
    <div className="linen-card spot overflow-hidden p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            {typeof rank === "number" && (
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#4e3222] font-mono text-xs font-extrabold text-white">
                #{rank}
              </span>
            )}
            {product.badge && (
              <span className="inline-flex items-center rounded-full bg-[#eed0bc] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#4e3222]">
                {product.badge}
              </span>
            )}
            {product.priceRange && (
              <span className="inline-flex items-center rounded-full border border-[#e4cfc0] bg-[#faf2ec] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#6e5241]">
                {product.priceRange}
              </span>
            )}
          </div>

          <h3 className="mt-2.5 font-display text-xl font-extrabold text-[#382216] sm:text-2xl">
            {product.name}
          </h3>
          <p className="mt-1 text-xs font-semibold text-[#b96d44]">
            Ideal para: <span className="font-normal text-[#5e4435]">{product.bestFor}</span>
          </p>
        </div>

        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          label="Comprobar precio"
          compact={compact}
        />
      </div>

      {/* Technical textile badges */}
      {(product.fabricComposition ||
        product.threadCountOrGsm ||
        product.pocketDepthCm ||
        product.careTemp) && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {product.fabricComposition && (
            <div className="rounded-xl border border-[#ebdcd0] bg-[#faf2ec] px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                Tejido
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#382216]">{product.fabricComposition}</p>
            </div>
          )}
          {product.threadCountOrGsm && (
            <div className="rounded-xl border border-[#ebdcd0] bg-[#faf2ec] px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                Hilos / Gramaje
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#382216]">{product.threadCountOrGsm}</p>
            </div>
          )}
          {product.pocketDepthCm && (
            <div className="rounded-xl border border-[#ebdcd0] bg-[#faf2ec] px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                Fuelle / Ajuste
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#382216]">{product.pocketDepthCm}</p>
            </div>
          )}
          {product.careTemp && (
            <div className="rounded-xl border border-[#ebdcd0] bg-[#faf2ec] px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8a6a58]">
                Lavado
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#382216]">{product.careTemp}</p>
            </div>
          )}
        </div>
      )}

      {product.analysis && (
        <p className="mt-4 text-sm leading-relaxed text-[#463226]">{product.analysis}</p>
      )}

      {!compact && (product.pros.length > 0 || product.cons.length > 0) && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#cde0cf] bg-[#f4faf5] p-3.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#3d5c42]">
              ✓ Puntos fuertes
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-[#2d4431]">
              {product.pros.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="mt-0.5 text-[#4b6b50]">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#efd2c6] bg-[#fdf5f1] p-3.5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9d4a27]">
              ✕ A tener en cuenta
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-[#69351f]">
              {product.cons.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="mt-0.5 text-[#b96d44]">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#e4cfc0] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#664b3b]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
