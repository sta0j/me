import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";

export const metadata = createMetadata("联系合作", "交易所合作、内容合作和信息更正入口。");

export default function ContactPage() {
  return (
    <Section eyebrow="联系合作" title="合作前先确认披露和核验边界" description="首版仅提供占位联系方式，真实邮箱、Telegram 或表单可在后续配置。">
      <div className="max-w-3xl rounded-3xl border border-line bg-white p-8 leading-8 text-muted">
        合作内容包括交易所返佣配置、活动信息核验、内容更正和品牌素材授权。请在上线前补充真实联系方式。
      </div>
    </Section>
  );
}
