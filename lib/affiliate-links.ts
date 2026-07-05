import affiliateLinksData from "@/content/affiliate-links/affiliate-links.json";
import type { AffiliateLink } from "@/types/affiliate";

export const affiliateLinks = affiliateLinksData as AffiliateLink[];

export function getAffiliateLink(id: string): AffiliateLink | null {
  return affiliateLinks.find((link) => link.id === id) ?? null;
}
