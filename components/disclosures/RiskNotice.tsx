import { highRiskNotice } from "@/lib/disclosures";

export function RiskNotice({ high = false }: { high?: boolean }) {
  return (
    <aside aria-label="风险提示" className="rounded-2xl border border-warning/30 bg-warning/10 p-4 text-sm leading-7 text-ink">
      <strong>风险提示：</strong>
      {high ? highRiskNotice : "加密资产价格波动剧烈，相关内容仅用于知识分享，不构成投资建议或收益承诺。"}
    </aside>
  );
}
