import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { exchanges, getExchange } from "@/lib/exchanges";
import { Section } from "@/components/common/Section";
import { Tag } from "@/components/common/Tag";
import { AffiliateCta } from "@/components/exchanges/AffiliateCta";
import { AffiliateDisclosure } from "@/components/disclosures/AffiliateDisclosure";
import { RiskNotice } from "@/components/disclosures/RiskNotice";

export function generateStaticParams() {
  return exchanges.map((exchange) => ({ slug: exchange.slug }));
}

type DynamicParams = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: DynamicParams }) {
  const { slug } = await params;
  const exchange = getExchange(slug);
  return createMetadata(exchange ? `${exchange.name} 返佣说明` : "交易所详情", exchange?.affiliate.rebateSummary);
}

export default async function ExchangeDetailPage({ params }: { params: DynamicParams }) {
  const { slug } = await params;
  const exchange = getExchange(slug);
  if (!exchange) notFound();

  return (
    <>
      <Section eyebrow="交易所详情" title={`${exchange.name} 返佣说明`} description={exchange.affiliate.rebateSummary}>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6 rounded-3xl border border-line bg-white p-6">
            <AffiliateDisclosure />
            <RiskNotice high />
            <div>
              <h2 className="text-xl font-semibold text-ink">适合哪些用户</h2>
              <div className="mt-3 flex flex-wrap gap-2">{exchange.suitableFor.map((item) => <Tag key={item}>{item}</Tag>)}</div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink">支持产品</h2>
              <p className="mt-3 leading-8 text-muted">{exchange.products.join("、")}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink">费用与核验</h2>
              <p className="mt-3 leading-8 text-muted">{exchange.fees.spot}；{exchange.fees.futures}。{exchange.affiliate.lastVerifiedLabel}。</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink">不适合哪些用户</h2>
              <p className="mt-3 leading-8 text-muted">不适合不了解 KYC、合约风险、地区限制或尚未完成基础安全设置的用户。返佣不应成为交易决策的唯一理由。</p>
            </div>
          </div>
          <aside className="h-fit rounded-3xl border border-line bg-white p-6">
            <h2 className="text-xl font-semibold text-ink">返佣入口</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{exchange.regions.notes}</p>
            <div className="mt-5">
              <AffiliateCta linkId={exchange.affiliate.linkId} exchangeSlug={exchange.slug} placement="exchange_detail" />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
