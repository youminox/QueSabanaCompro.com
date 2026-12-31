"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatFetchedAtES } from "@/lib/amazon-creators-client";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatRecommendedProduct {
  name: string;
  badge?: string;
  reason?: string;
  url: string;
  asin?: string | null;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean | null;
  live?: boolean;
  region?: AmazonStoreRegion;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor experto de QueSabanaCompro.com. Dime el ancho, largo y altura de tu colchón (o si pasas calor o frío al dormir) y te indico la medida exacta de sábanas, el fuelle necesario y el mejor tejido.";

const INITIAL_SUGGESTIONS = [
  "Mi colchón mide 150x200 y 34 cm de alto, ¿qué bajera compro?",
  "¿Percal, satén o bambú si paso calor por la noche?",
  "¿Cuál es la diferencia entre Queen USA y cama de 150?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qsc-visitor");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonStoreRegion>;
      if (custom?.detail === "ES" || custom?.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener("qsc-region-change", onRegionChange);

    try {
      let vid = localStorage.getItem("qsc_visitor_id");
      if (!vid) {
        vid = `qsc-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qsc_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
      window.removeEventListener("qsc-region-change", onRegionChange);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(product: ChatRecommendedProduct) {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: "chat-ai-product",
        article_title: product.name,
        category: product.badge || "chat-product",
        target_url: product.url,
        page_url: window.location.href,
      });
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // never block navigation
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recommendedProducts: ChatRecommendedProduct[] = Array.isArray(
          data.recommended_products
        )
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recommendedProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba de nuevo en unos segundos o usa nuestra Calculadora de Medidas arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, usa nuestro Selector Interactivo de Medidas de Sábanas para conocer tu talla exacta.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[540px] w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#dfcab9] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#4e3222] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eed0bc] font-display text-xs font-black text-[#4e3222]">
                QS
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">
                  Asesor QueSabanaCompro
                </p>
                <p className="font-mono text-[10px] text-[#eed0bc]">
                  En línea · Medidas, Hilos y Tejidos ({region})
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-full px-2 py-1 text-xs text-[#eed0bc] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#faf2ec] p-3.5 text-xs">
            {messages.map((m, idx) => {
              const products = m.recommended_products || [];
              const anyLivePrice = products.some(
                (p) => (p.region || region) === "ES" && p.live === true && Boolean(p.price_display)
              );
              const firstFetchedAt = anyLivePrice
                ? formatFetchedAtES(products.find((p) => p.fetched_at)?.fetched_at)
                : null;

              return (
                <div key={idx} className="space-y-2">
                  <div className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-[#4e3222] text-white"
                          : "border border-[#e5d1c2] bg-white text-[#463226] shadow-xs"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>

                  {m.role === "assistant" && products.length > 0 && (
                    <div className="space-y-2 pl-1">
                      {products.map((prod, pIdx) => {
                        const prodRegion = prod.region || region;
                        const showLivePrice =
                          prodRegion === "ES" &&
                          prod.live === true &&
                          Boolean(prod.price_display);
                        return (
                          <div
                            key={`${prod.name}-${pIdx}`}
                            className="rounded-2xl border border-[#e3cbb9] bg-white p-2.5 shadow-xs"
                          >
                            <div className="flex items-start gap-2.5">
                              {prod.image_url && (
                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackProductClick(prod)}
                                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#ebdcd0] bg-white p-1"
                                >
                                  <img
                                    src={prod.image_url}
                                    alt={prod.name}
                                    loading="lazy"
                                    className="max-h-14 max-w-14 object-contain"
                                  />
                                </a>
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1">
                                  {prod.badge && (
                                    <span className="rounded-full bg-[#eed0bc]/80 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#4e3222]">
                                      {prod.badge}
                                    </span>
                                  )}
                                  {showLivePrice && prod.in_stock && !prod.is_out_of_stock && (
                                    <span className="rounded-full bg-[#e6f4ea] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#1e6b3a]">
                                      ✓ En stock
                                    </span>
                                  )}
                                  {prodRegion === "ES" &&
                                    prod.live === true &&
                                    prod.is_out_of_stock && (
                                      <span className="rounded-full bg-amber-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-900">
                                        Sin stock
                                      </span>
                                    )}
                                </div>

                                <p className="mt-1 line-clamp-2 font-display text-xs font-extrabold leading-snug text-[#382216]">
                                  {prod.name}
                                </p>

                                {prod.reason && (
                                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#6b5040]">
                                    {prod.reason}
                                  </p>
                                )}

                                {showLivePrice && (
                                  <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
                                    <span className="font-display text-sm font-black text-[#382216]">
                                      {prod.price_display}
                                    </span>
                                    {prod.list_price_display &&
                                      prod.list_price_display !== prod.price_display && (
                                        <span className="text-[10px] text-[#8a6a58] line-through">
                                          {prod.list_price_display}
                                        </span>
                                      )}
                                    {typeof prod.savings_percentage === "number" &&
                                      prod.savings_percentage > 0 && (
                                        <span className="rounded-full bg-[#1e6b3a] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                                          -{prod.savings_percentage}%
                                        </span>
                                      )}
                                  </div>
                                )}

                                <div className="mt-2">
                                  <a
                                    href={prod.url}
                                    target="_blank"
                                    rel="nofollow sponsored noopener noreferrer"
                                    onClick={() => trackProductClick(prod)}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#4e3222] px-3 py-1 font-display text-[11px] font-bold text-white hover:bg-[#382216] transition-colors"
                                  >
                                    <span>
                                      {showLivePrice ? "Ver oferta en Amazon" : "Ver en Amazon"}
                                    </span>
                                    <span className="rounded-full bg-white/15 px-1.5 py-0.2 font-mono text-[9px]">
                                      {prodRegion}
                                    </span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {firstFetchedAt && (
                        <p className="px-1 font-mono text-[9px] text-[#8a6a58]">
                          Precios Amazon.es consultados el {firstFetchedAt} (sujetos a cambios).
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#e5d1c2] bg-white px-3.5 py-2 text-[#765a49]">
                  Consultando medidas, tejidos y opciones en Amazon…
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-[#efe0d5] bg-white px-3 pt-2 pb-1">
            <div className="flex flex-wrap gap-1.5 pb-2">
              {suggestions.slice(0, 2).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#e4cfc0] bg-[#faf2ec] px-2.5 py-1 text-[10px] font-semibold text-[#4e3222] hover:bg-[#eed0bc] transition-colors cursor-pointer text-left"
                >
                  {s}
                </button>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="flex items-center gap-2 pb-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe medidas o duda textil…"
                className="flex-1 rounded-full border border-[#dec4b2] bg-[#faf2ec] px-3.5 py-2 text-xs text-[#382216] outline-none focus:border-[#4e3222]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="rounded-full bg-[#4e3222] px-4 py-2 font-display text-xs font-bold text-white hover:bg-[#382216] disabled:opacity-50 cursor-pointer"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full bg-[#4e3222] px-4 py-3 font-display text-xs font-extrabold text-white shadow-xl hover:bg-[#382216] transition-transform hover:scale-[1.03] cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eed0bc] text-xs text-[#4e3222]">
            💬
          </span>
          <span>¿Dudas de medida o tejido?</span>
        </button>
      )}
    </div>
  );
}
