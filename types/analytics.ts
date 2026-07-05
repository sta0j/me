export type AffiliateClickEvent = {
  eventName: "affiliate_click";
  exchangeSlug: string;
  linkId: string;
  pagePath: string;
  placement: string;
  audience?: "beginner" | "advanced" | "both";
};

export type NotificationEventName =
  | "new_article_published"
  | "exchange_offer_updated"
  | "breaking_news_published"
  | "risk_alert_published"
  | "user_watchlist_triggered";
