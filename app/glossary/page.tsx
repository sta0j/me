import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";
import { glossary } from "@/lib/content";
import { Tag } from "@/components/common/Tag";

export const metadata = createMetadata("术语表", "用普通语言解释加密货币、交易所、链上和风险相关术语。");

export default function GlossaryPage() {
  return (
    <Section eyebrow="术语表" title="用普通语言解释行业黑话" description="新手可以先看短解释，再进入相关文章。后续 Telegram Bot 也可以复用这些术语数据。">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {glossary.map((term) => (
          <Link key={term.slug} href={`/glossary/${term.slug}`} className="rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft">
            <div className="mb-4 flex gap-2"><Tag>{term.category}</Tag><Tag>{term.difficulty}</Tag></div>
            <h2 className="text-xl font-semibold text-ink">{term.term}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{term.shortDefinition}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
