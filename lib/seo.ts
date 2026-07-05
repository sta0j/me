import type { Metadata } from "next";

const siteName = "Freedom Ascent 自由跃迁";
const description = "围绕财富自由、人生选择权、加密机会入口、风险边界和透明返佣构建你的自由系统。";

export function createMetadata(title?: string, summary?: string): Metadata {
  const pageTitle = title ? `${title} | ${siteName}` : siteName;
  const pageDescription = summary ?? description;

  return {
    title: pageTitle,
    description: pageDescription,
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      type: "website",
      siteName
    }
  };
}
