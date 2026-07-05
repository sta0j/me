import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";
import { TopicCard } from "@/components/learn/TopicCard";
import { getArticlesByAudience } from "@/lib/content";
import { RiskNotice } from "@/components/disclosures/RiskNotice";

export const metadata = createMetadata("进阶专题", "理解交易成本、返佣机制、合约风险和交易所对比。");

export default function AdvancedPage() {
  const articles = getArticlesByAudience("advanced");

  return (
    <>
      <Section eyebrow="进阶专题" title="从交易成本和风险边界开始比较" description="这里不承诺收益，只帮助你理解费用、返佣、产品支持和风险差异。">
        <RiskNotice high />
      </Section>
      <Section eyebrow="专题文章" title="进阶用户常看的问题">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => <TopicCard key={article.slug} article={article} />)}
        </div>
      </Section>
    </>
  );
}
