import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";
import { LearningPathCard } from "@/components/learn/LearningPathCard";
import { TopicCard } from "@/components/learn/TopicCard";
import { articles } from "@/lib/content";

export const metadata = createMetadata("学习中心", "按新手路径、进阶专题和主题分类学习加密知识。");

export default function LearnPage() {
  return (
    <>
      <Section eyebrow="学习中心" title="路径式学习，而不是文章迷宫" description="先选学习路径，再按主题深入。新手不会被复杂术语劝退，进阶用户也能快速进入专题。">
        <div className="grid gap-5 lg:grid-cols-2">
          <LearningPathCard title="新手入门路径" description="从加密基础、安全和交易所选择开始。" steps={["加密货币是什么", "账户与钱包安全", "选择交易所", "理解风险"]} href="/beginners" />
          <LearningPathCard title="进阶专题路径" description="围绕费用、返佣、合约和交易所对比建立判断框架。" steps={["手续费", "返佣机制", "资金费率", "风险控制"]} href="/advanced" />
        </div>
      </Section>
      <Section eyebrow="主题文章" title="按问题阅读">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => <TopicCard key={article.slug} article={article} />)}
        </div>
      </Section>
    </>
  );
}
