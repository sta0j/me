"use client";

import type { FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";

type ContentType = "articles" | "exchanges" | "affiliateLinks" | "glossary" | "faqs" | "news";

const contentTypes: Array<{ type: ContentType; label: string; description: string }> = [
  { type: "articles", label: "文章", description: "维护文章标题、摘要、正文、标签、风险等级和发布状态。" },
  { type: "exchanges", label: "交易所", description: "维护交易所资料、适合人群、KYC、地区限制和风险说明。" },
  { type: "affiliateLinks", label: "返佣链接", description: "维护开户链接、campaign、启停状态和返佣披露。" },
  { type: "glossary", label: "术语", description: "维护术语解释、分类、难度和关联术语。" },
  { type: "faqs", label: "FAQ", description: "维护常见问题、答案和分类。" },
  { type: "news", label: "快讯占位", description: "预留后续快讯和 Telegram Bot 推送内容。" }
];

const templates: Record<ContentType, Record<string, unknown>> = {
  articles: {
    title: "新文章标题",
    slug: "new-article",
    audience: "beginner",
    category: "分类",
    tags: ["标签"],
    summary: "文章摘要",
    affiliateLinks: false,
    riskLevel: "medium",
    status: "draft",
    lastReviewed: "待运营核验",
    readingMinutes: 3,
    body: ["第一段正文"]
  },
  exchanges: {
    slug: "new-exchange",
    name: "New Exchange",
    logo: { type: "placeholder", alt: "New Exchange logo" },
    status: "draft",
    suitableFor: ["适合人群"],
    products: ["现货"],
    affiliate: {
      enabled: false,
      linkId: "new-exchange-main",
      disclosureRequired: true,
      rebateSummary: "返佣说明待配置",
      lastVerifiedLabel: "待运营核验"
    },
    fees: { spot: "以官方费率页为准", futures: "以官方费率页为准" },
    kyc: { required: "unknown", notes: "不同地区和功能可能要求不同" },
    regions: { restricted: [], notes: "地区限制需以官方条款为准" },
    riskNotes: ["加密资产波动剧烈"],
    officialLinks: { homepage: "", fees: "", terms: "", risk: "" }
  },
  affiliateLinks: {
    id: "new-link",
    exchangeSlug: "new-exchange",
    url: "",
    campaign: "homepage",
    enabled: false,
    disclosure: "合作/返佣链接待配置，内容不构成投资建议。",
    regionNotes: "需核验地区限制。"
  },
  glossary: {
    term: "新术语",
    slug: "new-term",
    shortDefinition: "一句话解释",
    plainLanguageExplanation: "用普通语言解释这个术语。",
    category: "分类",
    difficulty: "入门",
    relatedTerms: []
  },
  faqs: {
    question: "新问题？",
    answer: "这里填写答案。",
    category: "分类"
  },
  news: {
    id: "new-news",
    title: "快讯标题",
    source: "manual",
    sourceUrl: "",
    category: "market",
    severity: "normal",
    publishedAt: "",
    summary: "快讯摘要",
    relatedAssets: [],
    status: "draft"
  }
};

function getItemTitle(item: unknown, index: number) {
  if (!item || typeof item !== "object") return `内容 ${index + 1}`;
  const record = item as Record<string, unknown>;
  return String(record.title ?? record.name ?? record.term ?? record.question ?? record.id ?? record.slug ?? `内容 ${index + 1}`);
}

function parseDraft(draft: string) {
  try {
    const parsed = JSON.parse(draft);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

function stringifyArray(value: unknown) {
  return Array.isArray(value) ? value.join("\n") : "";
}

function parseLines(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function AdminPage() {
  const [activeType, setActiveType] = useState<ContentType>("articles");
  const [items, setItems] = useState<unknown[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("请输入后台密码");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const activeMeta = useMemo(() => contentTypes.find((item) => item.type === activeType)!, [activeType]);

  function getAuthHeaders() {
    return {
      "x-cms-password": password
    };
  }

  function login(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();

    if (!password.trim()) {
      setStatus("请输入后台密码");
      return;
    }

    localStorage.setItem("freedom-ascent-cms-password", password);
    setIsLoggedIn(true);
    setStatus("正在加载内容...");
  }

  function logout() {
    localStorage.removeItem("freedom-ascent-cms-password");
    setPassword("");
    setIsLoggedIn(false);
    setItems([]);
    setDraft("");
    setStatus("已退出后台");
  }

  async function load(type: ContentType) {
    setStatus("正在加载内容...");
    const response = await fetch(`/api/admin/content?type=${type}`, {
      cache: "no-store",
      headers: getAuthHeaders()
    });
    const result = await response.json();

    if (!response.ok) {
      if (response.status === 401) {
        setIsLoggedIn(false);
      }
      setStatus(result.error ?? "加载失败");
      return;
    }

    setItems(result.data);
    setSelectedIndex(0);
    setDraft(JSON.stringify(result.data[0] ?? templates[type], null, 2));
    setStatus(`已加载 ${result.data.length} 条内容`);
  }

  async function saveAll(nextItems = items) {
    setStatus("正在保存...");
    let parsed: unknown;

    try {
      parsed = JSON.parse(draft);
    } catch {
      setStatus("保存失败：内容格式不正确");
      return;
    }

    const updated = [...nextItems];
    updated[selectedIndex] = parsed;

    const response = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeaders() },
      body: JSON.stringify({ type: activeType, data: updated })
    });
    const result = await response.json();

    if (!response.ok) {
      if (response.status === 401) {
        setIsLoggedIn(false);
      }
      setStatus(result.error ?? "保存失败");
      return;
    }

    setItems(updated);
    setStatus(`保存成功，共 ${result.count} 条内容`);
  }

  function selectItem(index: number) {
    setSelectedIndex(index);
    setDraft(JSON.stringify(items[index] ?? templates[activeType], null, 2));
  }

  function updateArticleField(field: string, value: unknown) {
    const current = parseDraft(draft);
    const next = { ...current, [field]: value };
    setDraft(JSON.stringify(next, null, 2));
  }

  function addItem() {
    const next = [...items, { ...templates[activeType] }];
    setItems(next);
    setSelectedIndex(next.length - 1);
    setDraft(JSON.stringify(next[next.length - 1], null, 2));
    setStatus("已新增草稿，保存后生效");
  }

  function duplicateItem() {
    const current = items[selectedIndex] ?? templates[activeType];
    const next = [...items, JSON.parse(JSON.stringify(current))];
    setItems(next);
    setSelectedIndex(next.length - 1);
    setDraft(JSON.stringify(next[next.length - 1], null, 2));
    setStatus("已复制当前内容，保存后生效");
  }

  async function deleteItem() {
    const next = items.filter((_, index) => index !== selectedIndex);
    const nextIndex = Math.max(0, selectedIndex - 1);
    setItems(next);
    setSelectedIndex(nextIndex);
    setDraft(JSON.stringify(next[nextIndex] ?? templates[activeType], null, 2));

    const response = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeaders() },
      body: JSON.stringify({ type: activeType, data: next })
    });
    const result = await response.json();
    setStatus(response.ok ? `已删除并保存，共 ${result.count} 条内容` : result.error ?? "删除失败");
  }

  useEffect(() => {
    const savedPassword = localStorage.getItem("freedom-ascent-cms-password");

    if (savedPassword) {
      setPassword(savedPassword);
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      load(activeType);
    }
  }, [activeType, isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#050713] px-5 py-24 text-white">
        <form onSubmit={login} className="w-full max-w-md rounded-[2rem] border border-white/12 bg-white/8 p-7 shadow-[0_28px_90px_rgba(0,0,0,0.28)] backdrop-blur-xl">
          <p className="text-sm font-bold text-cyan-200">Freedom Ascent CMS</p>
          <h1 className="mt-3 text-3xl font-black">后台登录</h1>
          <p className="mt-3 text-sm leading-7 text-white/62">
            请输入后台密码后管理文章、交易所、返佣链接、术语和 FAQ。线上部署必须在 Vercel 环境变量中设置 `CMS_ADMIN_PASSWORD`。
          </p>
          <label className="mt-6 block text-sm font-bold text-white">后台密码</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="请输入后台密码"
            className="mt-2 w-full rounded-2xl border border-white/14 bg-[#020617] px-4 py-3 text-white outline-none focus:border-cyan-200"
          />
          <button type="submit" className="mt-5 w-full rounded-full bg-white px-5 py-3 text-sm font-black text-[#050713]">
            进入后台
          </button>
          <p className="mt-4 text-sm text-white/55">{status}</p>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050713] px-5 py-24 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-bold text-cyan-200">Freedom Ascent CMS</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-4xl font-black sm:text-5xl">内容管理后台</h1>
            <button onClick={logout} className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/16">
              退出登录
            </button>
          </div>
          <p className="mt-4 max-w-3xl text-base leading-8 text-white/62">
            这是第一版轻量 CMS。修改内容后点击保存，前台会从对应 JSON 内容文件读取。上线前建议把默认密码改成强密码。
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          {contentTypes.map((item) => (
            <button
              key={item.type}
              onClick={() => setActiveType(item.type)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                activeType === item.type ? "bg-white text-[#050713]" : "bg-white/10 text-white hover:bg-white/18"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <aside className="rounded-3xl border border-white/12 bg-white/8 p-4 backdrop-blur-xl">
            <div className="mb-4">
              <h2 className="text-xl font-black">{activeMeta.label}</h2>
              <p className="mt-2 text-sm leading-7 text-white/58">{activeMeta.description}</p>
            </div>
            <div className="mb-4 flex gap-2">
              <button onClick={addItem} className="rounded-full bg-cyan-200 px-4 py-2 text-sm font-black text-[#06111c]">
                新增
              </button>
              <button onClick={duplicateItem} className="rounded-full bg-white/12 px-4 py-2 text-sm font-bold text-white">
                复制
              </button>
              <button onClick={deleteItem} className="rounded-full bg-red-400/18 px-4 py-2 text-sm font-bold text-red-100">
                删除
              </button>
            </div>
            <div className="max-h-[58vh] space-y-2 overflow-auto pr-1">
              {items.map((item, index) => (
                <button
                  key={`${activeType}-${index}-${getItemTitle(item, index)}`}
                  onClick={() => selectItem(index)}
                  className={`w-full rounded-2xl px-4 py-3 text-left text-sm transition ${
                    selectedIndex === index ? "bg-white text-[#050713]" : "bg-white/8 text-white hover:bg-white/14"
                  }`}
                >
                  <span className="block font-black">{getItemTitle(item, index)}</span>
                  <span className="mt-1 block text-xs opacity-65">第 {index + 1} 条</span>
                </button>
              ))}
            </div>
          </aside>

          <section className="rounded-3xl border border-white/12 bg-white/8 p-4 backdrop-blur-xl">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-black">{activeType === "articles" ? "文章编辑器" : "JSON 编辑器"}</h2>
                <p className="mt-1 text-sm text-white/58">{status}</p>
              </div>
              <button onClick={() => saveAll()} className="rounded-full bg-white px-5 py-2.5 text-sm font-black text-[#050713]">
                保存当前内容
              </button>
            </div>
            {activeType === "articles" ? (
              <ArticleForm
                article={parseDraft(draft)}
                onChange={updateArticleField}
              />
            ) : (
              <>
                <textarea
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  spellCheck={false}
                  className="min-h-[62vh] w-full resize-y rounded-2xl border border-white/10 bg-[#020617] p-4 font-mono text-sm leading-7 text-cyan-50 outline-none ring-0 focus:border-cyan-200/70"
                />
                <p className="mt-3 text-sm leading-7 text-white/52">
                  提示：数组字段用 JSON 数组，例如 tags、body、products。保存前请确保 JSON 格式有效。
                </p>
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function ArticleForm({
  article,
  onChange
}: {
  article: Record<string, unknown>;
  onChange: (field: string, value: unknown) => void;
}) {
  const inputClass = "mt-2 w-full rounded-2xl border border-white/10 bg-[#020617] px-4 py-3 text-white outline-none focus:border-cyan-200";
  const labelClass = "text-sm font-bold text-white";

  return (
    <div className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className={labelClass}>
          文章标题
          <input className={inputClass} value={String(article.title ?? "")} onChange={(event) => onChange("title", event.target.value)} />
        </label>
        <label className={labelClass}>
          URL Slug
          <input className={inputClass} value={String(article.slug ?? "")} onChange={(event) => onChange("slug", event.target.value)} />
        </label>
      </div>

      <label className={labelClass}>
        文章摘要
        <textarea
          className={`${inputClass} min-h-24 resize-y leading-7`}
          value={String(article.summary ?? "")}
          onChange={(event) => onChange("summary", event.target.value)}
        />
      </label>

      <div className="grid gap-5 md:grid-cols-3">
        <label className={labelClass}>
          受众
          <select className={inputClass} value={String(article.audience ?? "beginner")} onChange={(event) => onChange("audience", event.target.value)}>
            <option value="beginner">新手</option>
            <option value="advanced">进阶</option>
            <option value="both">通用</option>
          </select>
        </label>
        <label className={labelClass}>
          分类
          <input className={inputClass} value={String(article.category ?? "")} onChange={(event) => onChange("category", event.target.value)} />
        </label>
        <label className={labelClass}>
          阅读分钟
          <input
            type="number"
            min="1"
            className={inputClass}
            value={Number(article.readingMinutes ?? 3)}
            onChange={(event) => onChange("readingMinutes", Number(event.target.value))}
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <label className={labelClass}>
          风险等级
          <select className={inputClass} value={String(article.riskLevel ?? "medium")} onChange={(event) => onChange("riskLevel", event.target.value)}>
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
        </label>
        <label className={labelClass}>
          发布状态
          <select className={inputClass} value={String(article.status ?? "draft")} onChange={(event) => onChange("status", event.target.value)}>
            <option value="draft">草稿</option>
            <option value="review">审核中</option>
            <option value="published">已发布</option>
            <option value="archived">已归档</option>
          </select>
        </label>
        <label className={labelClass}>
          最后核验
          <input className={inputClass} value={String(article.lastReviewed ?? "")} onChange={(event) => onChange("lastReviewed", event.target.value)} />
        </label>
      </div>

      <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm font-bold text-white">
        <input
          type="checkbox"
          checked={Boolean(article.affiliateLinks)}
          onChange={(event) => onChange("affiliateLinks", event.target.checked)}
        />
        这篇文章包含返佣/合作链接
      </label>

      <label className={labelClass}>
        标签，每行一个
        <textarea
          className={`${inputClass} min-h-28 resize-y leading-7`}
          value={stringifyArray(article.tags)}
          onChange={(event) => onChange("tags", parseLines(event.target.value))}
        />
      </label>

      <label className={labelClass}>
        正文段落，每段一行
        <textarea
          className={`${inputClass} min-h-[260px] resize-y leading-8`}
          value={stringifyArray(article.body)}
          onChange={(event) => onChange("body", parseLines(event.target.value))}
        />
      </label>

      <p className="text-sm leading-7 text-white/52">
        保存后文章会写入 `content/articles/articles.json`。如果修改 slug，文章链接也会随之变化。
      </p>
    </div>
  );
}
