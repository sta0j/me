import { Card } from "@/components/common/Card";

const items = [
  ["清楚披露", "所有返佣入口附近展示合作/返佣披露。"],
  ["风险优先", "高风险内容不会使用收益承诺或稳赚暗示。"],
  ["信息可核验", "交易所费率、活动和地区限制标注核验状态。"],
  ["后续可扩展", "快讯、Bot、用户订阅和后台均预留数据模型。"]
];

export function TrustAndDisclosure() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map(([title, desc]) => (
        <Card key={title}>
          <h3 className="text-lg font-semibold text-ink">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-muted">{desc}</p>
        </Card>
      ))}
    </div>
  );
}
