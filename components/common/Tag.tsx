export function Tag({ children }: { children: string }) {
  return <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium text-ink">{children}</span>;
}
