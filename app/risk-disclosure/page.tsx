import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";
import { RiskNotice } from "@/components/disclosures/RiskNotice";

export const metadata = createMetadata("风险提示", "加密资产、合约、杠杆、返佣和交易所使用相关风险提示。");

export default function RiskDisclosurePage() {
  return (
    <Section eyebrow="风险提示" title="先理解风险，再做选择" description="本站内容仅用于知识分享，不构成投资建议、交易建议或收益承诺。">
      <div className="max-w-3xl space-y-5 rounded-3xl border border-line bg-white p-8">
        <RiskNotice high />
        {[
          "加密资产价格波动剧烈，可能导致本金损失。",
          "合约、杠杆、借贷和质押等产品具有更高风险。",
          "不同地区的交易所服务、KYC、出入金和活动资格可能不同。",
          "返佣只影响费用或活动奖励，不代表交易更安全，也不构成收益承诺。"
        ].map((item) => <p key={item} className="leading-8 text-muted">{item}</p>)}
      </div>
    </Section>
  );
}
