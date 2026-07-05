import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo";
import { getGlossaryTerm, glossary } from "@/lib/content";
import { Section } from "@/components/common/Section";
import { Tag } from "@/components/common/Tag";

export function generateStaticParams() {
  return glossary.map((term) => ({ slug: term.slug }));
}

type DynamicParams = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: DynamicParams }) {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  return createMetadata(term?.term, term?.shortDefinition);
}

export default async function GlossaryTermPage({ params }: { params: DynamicParams }) {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  if (!term) notFound();

  return (
    <Section eyebrow={term.category} title={term.term} description={term.shortDefinition}>
      <div className="max-w-3xl rounded-3xl border border-line bg-white p-8">
        <p className="text-lg leading-9 text-ink">{term.plainLanguageExplanation}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {term.relatedTerms.map((related) => <Tag key={related}>{related}</Tag>)}
        </div>
      </div>
    </Section>
  );
}
