import articlesData from "@/content/articles/articles.json";
import glossaryData from "@/content/glossary/glossary.json";
import faqsData from "@/content/faqs/faqs.json";
import type { Article, FAQ, GlossaryTerm } from "@/types/content";

export const articles = articlesData as Article[];
export const glossary = glossaryData as GlossaryTerm[];
export const faqs = faqsData as FAQ[];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug) ?? null;
}

export function getGlossaryTerm(slug: string) {
  return glossary.find((term) => term.slug === slug) ?? null;
}

export function getArticlesByAudience(audience: Article["audience"]) {
  return articles.filter((article) => article.audience === audience || article.audience === "both");
}
