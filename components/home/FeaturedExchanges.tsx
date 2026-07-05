import { ExchangeCard } from "@/components/exchanges/ExchangeCard";
import { getPublishedExchanges } from "@/lib/exchanges";

export function FeaturedExchanges() {
  const exchanges = getPublishedExchanges();

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {exchanges.map((exchange) => (
        <ExchangeCard key={exchange.slug} exchange={exchange} placement="home_featured_exchange" />
      ))}
    </div>
  );
}
