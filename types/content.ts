export type Audience = "beginner" | "advanced" | "both";
export type ContentStatus = "draft" | "review" | "published" | "archived";
export type RiskLevel = "low" | "medium" | "high";

export type Article = {
  title: string;
  slug: string;
  audience: Audience;
  category: string;
  tags: string[];
  summary: string;
  affiliateLinks: boolean;
  riskLevel: RiskLevel;
  status: ContentStatus;
  lastReviewed: string;
  readingMinutes: number;
  body: string[];
};

export type GlossaryTerm = {
  term: string;
  slug: string;
  shortDefinition: string;
  plainLanguageExplanation: string;
  category: string;
  difficulty: "入门" | "进阶";
  relatedTerms: string[];
};

export type FAQ = {
  question: string;
  answer: string;
  category: string;
};
