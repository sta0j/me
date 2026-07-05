import { affiliateDisclosure } from "@/lib/disclosures";

export function AffiliateDisclosure({ compact = false }: { compact?: boolean }) {
  return (
    <aside aria-label="返佣披露" className="rounded-2xl border border-accent/20 bg-accent/5 p-4 text-sm leading-7 text-ink">
      <strong>返佣披露：</strong>
      {compact ? "部分链接可能为合作或返佣链接，内容不构成投资建议。" : affiliateDisclosure}
    </aside>
  );
}
