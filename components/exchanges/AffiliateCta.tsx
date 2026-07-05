"use client";

import { getAffiliateLink } from "@/lib/affiliate-links";
import { trackAffiliateClick } from "@/lib/analytics";

type Props = {
  linkId: string;
  exchangeSlug: string;
  placement: string;
  label?: string;
};

export function AffiliateCta({ linkId, exchangeSlug, placement, label = "注册领取返佣" }: Props) {
  const link = getAffiliateLink(linkId);

  if (!link || !link.enabled || !link.url) {
    return (
      <div className="space-y-2">
        <button disabled className="w-full rounded-full bg-ink/10 px-4 py-3 text-sm font-semibold text-muted">
          返佣链接待配置
        </button>
        <p className="text-xs leading-5 text-muted">合作/返佣链接待运营核验，内容不构成投资建议。</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <a
        href={link.url}
        target="_blank"
        rel="noreferrer sponsored"
        onClick={() =>
          trackAffiliateClick({
            eventName: "affiliate_click",
            exchangeSlug,
            linkId,
            pagePath: window.location.pathname,
            placement,
            audience: "both"
          })
        }
        className="inline-flex w-full items-center justify-center rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-soft"
      >
        {label}
      </a>
      <p className="text-xs leading-5 text-muted">{link.disclosure}</p>
    </div>
  );
}
