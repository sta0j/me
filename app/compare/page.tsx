import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";
import { ExchangeCompareTable } from "@/components/exchanges/ExchangeCompareTable";
import { getPublishedExchanges } from "@/lib/exchanges";
import { AffiliateDisclosure } from "@/components/disclosures/AffiliateDisclosure";

export const metadata = createMetadata("交易所对比", "按新手模式和进阶模式比较多个交易所的返佣、费用、KYC、产品和风险。");

export default function ComparePage() {
  const exchanges = getPublishedExchanges();

  return (
    <Section eyebrow="交易所对比" title="同一张表，给新手和进阶用户不同信息密度" description="默认展示新手更关心的安全和适用性；进阶模式再展开费用、产品和活动字段。">
      <div className="mb-6">
        <AffiliateDisclosure compact />
      </div>
      <ExchangeCompareTable exchanges={exchanges} />
    </Section>
  );
}
