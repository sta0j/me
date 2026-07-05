import { Card } from "@/components/common/Card";
import { routes } from "@/lib/routes";
import Link from "next/link";

const intents = [
  { title: "我是新手", desc: "从钱包、安全、交易所选择和常见误区开始。", href: routes.beginners },
  { title: "我有经验", desc: "快速查看费用、返佣、合约风险和进阶专题。", href: routes.advanced },
  { title: "我只想对比", desc: "按新手模式或进阶模式比较多个交易所。", href: routes.compare }
];

export function UserIntentSwitch() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {intents.map((intent) => (
        <Link key={intent.href} href={intent.href}>
          <Card className="h-full">
            <h3 className="text-xl font-semibold text-ink">{intent.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted">{intent.desc}</p>
            <span className="mt-6 inline-flex text-sm font-semibold text-accent">进入路径 →</span>
          </Card>
        </Link>
      ))}
    </div>
  );
}
