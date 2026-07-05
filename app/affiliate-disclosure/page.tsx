import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";
import { AffiliateDisclosure } from "@/components/disclosures/AffiliateDisclosure";

export const metadata = createMetadata("返佣披露", "说明本站合作链接、返佣关系和信息核验边界。");

export default function AffiliateDisclosurePage() {
  return (
    <Section eyebrow="返佣披露" title="把合作关系放在用户点击前" description="透明披露是这个网站建立信任的基础，而不是页脚里的补充说明。">
      <div className="max-w-3xl space-y-5 rounded-3xl border border-line bg-white p-8">
        <AffiliateDisclosure />
        <p className="leading-8 text-muted">交易所开户链接、返佣比例、活动时间、地区限制和素材授权需要运营方提供并定期核验。页面中的占位数据不代表真实活动。</p>
        <p className="leading-8 text-muted">佣金关系不会改变本站对费用、风险和适用场景的披露，也不应成为用户选择交易所或进行交易的唯一理由。</p>
      </div>
    </Section>
  );
}
