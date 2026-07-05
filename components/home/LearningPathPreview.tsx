import { LearningPathCard } from "@/components/learn/LearningPathCard";

export function LearningPathPreview() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <LearningPathCard
        title="新手入门路径"
        description="从概念、安全和交易所选择开始，不需要先理解复杂术语。"
        steps={["什么是加密货币", "钱包与账户安全", "如何选择交易所", "现货与合约风险"]}
        href="/beginners"
      />
      <LearningPathCard
        title="进阶专题路径"
        description="围绕交易成本、返佣机制、资金费率和交易所对比建立判断框架。"
        steps={["手续费与返佣", "Maker/Taker", "资金费率", "储备证明与限制"]}
        href="/advanced"
      />
    </div>
  );
}
