import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/common/Section";

export const metadata = createMetadata("隐私政策", "说明首版网站的匿名行为记录和后续用户体系预留。");

export default function PrivacyPage() {
  return (
    <Section eyebrow="隐私政策" title="首版默认不需要登录" description="当前首版只预留匿名点击事件封装，不实现用户账户、个人资料或 Telegram 绑定。">
      <div className="max-w-3xl space-y-4 rounded-3xl border border-line bg-white p-8 leading-8 text-muted">
        <p>外链点击埋点用于理解页面和模块表现，首版不绑定个人身份。</p>
        <p>后续如接入用户体系、邮件订阅、Telegram Bot 或第三方分析工具，应更新本页面并加入 Cookie 与数据处理说明。</p>
      </div>
    </Section>
  );
}
