import Link from "next/link";
import type { Article } from "@/types/content";
import { Card } from "@/components/common/Card";
import { Tag } from "@/components/common/Tag";

export function TopicCard({ article }: { article: Article }) {
  return (
    <Link href={`/articles/${article.slug}`}>
      <Card className="h-full">
        <div className="mb-4 flex flex-wrap gap-2">
          <Tag>{article.category}</Tag>
          <Tag>{article.audience === "beginner" ? "新手" : article.audience === "advanced" ? "进阶" : "通用"}</Tag>
        </div>
        <h3 className="text-xl font-semibold text-ink">{article.title}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{article.summary}</p>
        <p className="mt-5 text-xs font-semibold text-accent">{article.readingMinutes} 分钟阅读 →</p>
      </Card>
    </Link>
  );
}
