import Link from "next/link";
import { primaryNav, routes } from "@/lib/routes";

export function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/16 bg-[#050713]/72 shadow-[0_18px_70px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <Link href={routes.home} className="group flex items-center gap-3" aria-label="Freedom Ascent 首页">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-amber-100/70 bg-gradient-to-br from-amber-100 via-orange-400 to-yellow-600 text-lg font-black text-[#1b1200] shadow-[0_0_28px_rgba(250,204,21,0.35)] transition group-hover:rotate-12">
            ₿
          </span>
          <span className="text-sm font-bold text-white sm:text-base">Freedom Ascent</span>
        </Link>
        <nav className="hidden items-center gap-2 lg:flex" aria-label="主导航">
          {primaryNav.map((item) => (
            <Link key={item.label} href={item.href} className="rounded-full px-4 py-2 text-sm font-bold text-white transition hover:bg-white/14 hover:text-cyan-100">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden sm:block">
          <Link href={routes.contact} className="rounded-full border border-cyan-100/55 bg-cyan-100/18 px-4 py-2 text-sm font-bold text-white shadow-[0_0_24px_rgba(27,199,212,0.18)] transition hover:bg-cyan-100/28">
            订阅邮件
          </Link>
        </div>
        <Link href={routes.contact} className="rounded-full bg-white/16 px-3.5 py-2 text-sm font-semibold text-white sm:hidden">
          订阅
        </Link>
      </div>
    </header>
  );
}
