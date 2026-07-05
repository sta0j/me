import Link from "next/link";
import { routes } from "@/lib/routes";

const links = [
  ["风险提示", routes.risk],
  ["返佣披露", routes.affiliate],
  ["隐私政策", routes.privacy],
  ["关于我们", routes.about],
  ["联系合作", routes.contact]
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050713]">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-white text-sm font-black text-ink">F</span>
            <span className="font-semibold text-white">Freedom Ascent · 自由跃迁</span>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-white/55">
            Build wealth. Buy back your life. 让财富成为选择人生的权利。本站内容仅用于信息分享，不构成投资建议、交易建议或收益承诺。
          </p>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm" aria-label="页脚导航">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-white/55 transition hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
