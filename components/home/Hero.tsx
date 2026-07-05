import { Button } from "@/components/common/Button";
import { shortAffiliateDisclosure } from "@/lib/disclosures";
import { routes } from "@/lib/routes";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
      <div className="mx-auto grid min-h-[76vh] max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <p className="mb-5 inline-flex rounded-full border border-line bg-white/70 px-4 py-2 text-sm font-medium text-muted">
            新手学习 · 交易所对比 · 返佣披露
          </p>
          <h1 className="animate-fade-up text-5xl font-semibold tracking-[-0.05em] text-ink sm:text-6xl lg:text-7xl">
            先学懂加密交易，再选择适合你的交易所返佣入口
          </h1>
          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-8 text-muted [animation-delay:120ms]">
            面向新手和进阶用户，提供加密基础、交易所对比、返佣说明与风险提示。少一点噪音，多一点清晰路径。
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={routes.beginners}>新手从这里开始</Button>
            <Button href={routes.compare} variant="secondary">比较交易所返佣</Button>
          </div>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted">{shortAffiliateDisclosure}</p>
        </div>
        <div className="relative z-10 animate-float rounded-[2rem] border border-white/80 bg-white/70 p-5 shadow-soft backdrop-blur">
          <div className="rounded-[1.5rem] bg-ink p-6 text-white">
            <p className="text-sm text-white/60">最少按钮的入口</p>
            <div className="mt-8 grid gap-3">
              {["我是新手：先理解概念与安全", "我有经验：直接比较费用与返佣", "我只想核验：查看风险与披露"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/10 p-4 text-sm">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl bg-white p-4 text-ink">
              <p className="text-sm font-semibold">信任优先</p>
              <p className="mt-2 text-sm leading-6 text-muted">返佣、风险、地区限制和最后核验状态在用户点击前展示。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
