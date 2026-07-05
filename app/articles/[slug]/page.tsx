import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { articles, getArticle } from "@/lib/content";
import { Section } from "@/components/common/Section";
import { Tag } from "@/components/common/Tag";
import { AffiliateDisclosure } from "@/components/disclosures/AffiliateDisclosure";
import { RiskNotice } from "@/components/disclosures/RiskNotice";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

type DynamicParams = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: DynamicParams }) {
  const { slug } = await params;
  const article = getArticle(slug);
  return createMetadata(article?.title, article?.summary);
}

export default async function ArticlePage({ params }: { params: DynamicParams }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <Section eyebrow={article.category} title={article.title} description={article.summary}>
      <div className="mb-6 flex flex-wrap gap-2">
        {article.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
        <Tag>{article.lastReviewed}</Tag>
      </div>
      <article className="max-w-3xl space-y-6 rounded-3xl border border-line bg-white p-6 text-base leading-8 text-ink sm:p-8">
        {article.affiliateLinks ? <AffiliateDisclosure compact /> : null}
        {article.riskLevel === "high" ? <RiskNotice high /> : article.riskLevel === "medium" ? <RiskNotice /> : null}
        {article.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
    </Section>
  );
}
