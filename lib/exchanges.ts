import exchangesData from "@/content/exchanges/exchanges.json";
import type { Exchange } from "@/types/exchange";

export const exchanges = exchangesData as Exchange[];

export function getExchange(slug: string) {
  return exchanges.find((exchange) => exchange.slug === slug) ?? null;
}

export function getPublishedExchanges() {
  return exchanges.filter((exchange) => exchange.status === "published");
}
