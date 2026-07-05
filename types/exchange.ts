import type { ContentStatus } from "./content";

export type Exchange = {
  slug: string;
  name: string;
  logo: {
    type: "placeholder" | "image";
    alt: string;
  };
  status: ContentStatus;
  suitableFor: string[];
  products: string[];
  affiliate: {
    enabled: boolean;
    linkId: string;
    disclosureRequired: boolean;
    rebateSummary: string;
    lastVerifiedLabel: string;
  };
  fees: {
    spot: string;
    futures: string;
  };
  kyc: {
    required: "yes" | "no" | "unknown";
    notes: string;
  };
  regions: {
    restricted: string[];
    notes: string;
  };
  riskNotes: string[];
  officialLinks: {
    homepage: string;
    fees: string;
    terms: string;
    risk: string;
  };
};
