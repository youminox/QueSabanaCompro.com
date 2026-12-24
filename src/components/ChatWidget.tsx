"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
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
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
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
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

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
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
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
        <div className="flex h-[510px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#dfcab9] bg-white shadow-2xl">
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
                  En línea · Medidas, Hilos y Tejidos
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
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#4e3222] text-white"
                      : "border border-[#e5d1c2] bg-white text-[#463226] shadow-xs"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#e5d1c2] bg-white px-3.5 py-2 text-[#765a49]">
                  Consultando medidas y tejidos…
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
