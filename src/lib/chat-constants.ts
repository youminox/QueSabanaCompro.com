export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quesabanacompro-chat";

export const OPEN_CHAT_EVENT = "qsc-open-chat";
export const PREFILL_SELECTOR_EVENT = "qsc-prefill-selector";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToSizeSelector(preset?: {
  region?: "ES" | "US" | "LATAM" | "CUSTOM";
  widthCm?: number;
  lengthCm?: number;
  heightCm?: number;
}) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PREFILL_SELECTOR_EVENT, { detail: preset }));
  }
  const el = document.getElementById("selector-medidas");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/calculadora-medidas/";
  }
}
