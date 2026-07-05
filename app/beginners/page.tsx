import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";
import { TopicCard } from "@/components/learn/TopicCard";
import { getArticlesByAudience } from "@/lib/content";
import { RiskNotice } from "@/components/disclosures/RiskNotice";

export const metadata = createMetadata("新手入门", "从零基础理解加密货币、钱包安全、交易所选择和常见风险。");

export default function BeginnersPage() {
  const articles = getArticlesByAudience("beginner");

  return (
    <>
      <Section eyebrow="新手入门" title="不要先追热点，先学会避坑" description="这条路径默认你没有加密基础，会从概念、安全和交易所选择开始。">
        <div className="grid gap-4 md:grid-cols-4">
          {["理解概念", "保护账户", "选择交易所", "认识风险"].map((step, index) => (
            <div key={step} className="rounded-3xl border border-line bg-white p-6">
              <span className="text-sm font-semibold text-accent">0{index + 1}</span>
              <h3 className="mt-3 text-xl font-semibold text-ink">{step}</h3>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <RiskNotice />
        </div>
      </Section>
      <Section eyebrow="推荐阅读" title="从这些内容开始">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => <TopicCard key={article.slug} article={article} />)}
        </div>
      </Section>
    </>
  );
}
