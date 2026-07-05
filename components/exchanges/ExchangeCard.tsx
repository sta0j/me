import Link from "next/link";
import type { Exchange } from "@/types/exchange";
import { Card } from "@/components/common/Card";
import { Tag } from "@/components/common/Tag";
import { AffiliateCta } from "@/components/exchanges/AffiliateCta";

export function ExchangeCard({ exchange, placement = "exchange_card" }: { exchange: Exchange; placement?: string }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-ink text-sm font-bold text-white">
            {exchange.name.slice(0, 2).toUpperCase()}
          </div>
          <h3 className="text-2xl font-semibold text-ink">{exchange.name}</h3>
          <p className="mt-2 text-sm text-muted">{exchange.affiliate.lastVerifiedLabel}</p>
        </div>
        <Link href={`/exchanges/${exchange.slug}`} className="rounded-full bg-ink/5 px-3 py-1 text-xs font-semibold text-ink">
          详情
        </Link>
      </div>
      <p className="mt-5 text-sm leading-7 text-muted">{exchange.affiliate.rebateSummary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {exchange.products.slice(0, 4).map((product) => (
          <Tag key={product}>{product}</Tag>
        ))}
      </div>
      <div className="mt-6 flex-1">
        <p className="text-sm font-semibold text-ink">适合人群</p>
        <p className="mt-2 text-sm leading-7 text-muted">{exchange.suitableFor.join("、")}</p>
      </div>
      <div className="mt-6">
        <AffiliateCta linkId={exchange.affiliate.linkId} exchangeSlug={exchange.slug} placement={placement} />
      </div>
    </Card>
  );
}
