import type { ContentStatus } from "./content";

export type NewsItem = {
  id: string;
  title: string;
  source: "manual" | "feed" | "api";
  sourceUrl: string;
  category: "market" | "security" | "exchange" | "policy" | "education";
  severity: "normal" | "important" | "urgent";
  publishedAt: string;
  summary: string;
  relatedAssets: string[];
  status: ContentStatus;
};
