import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="mt-4 text-4xl font-semibold text-ink">这个页面暂时不存在</h1>
      <p className="mt-4 text-muted">你可以回到首页，或从学习中心重新选择路径。</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">回到首页</Link>
    </div>
  );
}
