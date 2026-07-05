import type { AffiliateClickEvent } from "@/types/analytics";

export function trackAffiliateClick(event: AffiliateClickEvent) {
  if (typeof window === "undefined") return;

  const payload = {
    ...event,
    timestamp: new Date().toISOString()
  };

  window.dispatchEvent(new CustomEvent("affiliate_click", { detail: payload }));

  if (process.env.NODE_ENV !== "production") {
    console.info("[analytics]", payload);
  }
}
