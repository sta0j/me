import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";
import { ExchangeCard } from "@/components/exchanges/ExchangeCard";
import { AffiliateDisclosure } from "@/components/disclosures/AffiliateDisclosure";
import { getPublishedExchanges } from "@/lib/exchanges";

export const metadata = createMetadata("交易所返佣", "多交易所返佣入口、适合人群、费用说明、KYC 和风险提示。");

export default function ExchangesPage() {
  const exchanges = getPublishedExchanges();

  return (
    <>
      <Section eyebrow="交易所返佣" title="先看适合谁，再看返佣入口" description="真实开户链接、比例和活动规则需要运营方核验后配置。当前页面展示结构和占位数据。">
        <AffiliateDisclosure />
      </Section>
      <Section eyebrow="交易所列表" title="多交易所返佣入口">
        <div className="grid gap-5 lg:grid-cols-3">
          {exchanges.map((exchange) => <ExchangeCard key={exchange.slug} exchange={exchange} placement="exchange_list" />)}
        </div>
      </Section>
    </>
  );
}
