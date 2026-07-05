import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";

export const metadata = createMetadata("关于我们", "Freedom Ascent 自由跃迁的定位、价值主张和透明披露原则。");

export default function AboutPage() {
  return (
    <Section eyebrow="关于我们" title="财富为人生服务，而不是人生为财富燃烧" description="Freedom Ascent 自由跃迁，关注财富自由背后的时间主权、人生选择权和长期价值。">
      <div className="max-w-3xl rounded-3xl border border-line bg-white p-8 leading-8 text-muted">
        我们不把财富自由包装成一夜暴富的幻觉。这里关注的是更清醒的机会地图、更透明的返佣关系、更明确的风险边界，以及一个人重新拿回时间、选择和尊严的能力。网站不会承诺收益，也不会把返佣包装成无风险福利。
      </div>
    </Section>
  );
}
