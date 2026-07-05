import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const contentFiles = {
  articles: "content/articles/articles.json",
  exchanges: "content/exchanges/exchanges.json",
  affiliateLinks: "content/affiliate-links/affiliate-links.json",
  glossary: "content/glossary/glossary.json",
  faqs: "content/faqs/faqs.json",
  news: "content/news/news-placeholder.json"
} as const;

type ContentType = keyof typeof contentFiles;
const localFallbackPassword = "freedom-admin-2026";

function isAuthorized(request: NextRequest) {
  const expectedPassword = process.env.CMS_ADMIN_PASSWORD || (process.env.NODE_ENV === "development" ? localFallbackPassword : "");
  const providedPassword = request.headers.get("x-cms-password") ?? "";

  if (!expectedPassword) {
    return false;
  }

  return providedPassword === expectedPassword;
}

function unauthorized() {
  return NextResponse.json({ error: "后台密码错误或未登录" }, { status: 401 });
}

function getContentPath(type: string) {
  if (!Object.prototype.hasOwnProperty.call(contentFiles, type)) {
    return null;
  }

  return path.join(process.cwd(), contentFiles[type as ContentType]);
}

async function readJson(filePath: string) {
  const raw = await fs.readFile(filePath, "utf-8");
  return JSON.parse(raw);
}

async function writeJson(filePath: string, data: unknown) {
  const pretty = `${JSON.stringify(data, null, 2)}\n`;
  await fs.writeFile(filePath, pretty, "utf-8");
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return unauthorized();
  }

  const type = request.nextUrl.searchParams.get("type") ?? "articles";
  const filePath = getContentPath(type);

  if (!filePath) {
    return NextResponse.json({ error: "不支持的内容类型" }, { status: 400 });
  }

  try {
    const data = await readJson(filePath);
    return NextResponse.json({ type, data });
  } catch (error) {
    return NextResponse.json({ error: "读取内容失败", detail: String(error) }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return unauthorized();
  }

  try {
    const body = await request.json();
    const type = String(body.type ?? "");
    const data = body.data;
    const filePath = getContentPath(type);

    if (!filePath) {
      return NextResponse.json({ error: "不支持的内容类型" }, { status: 400 });
    }

    if (!Array.isArray(data)) {
      return NextResponse.json({ error: "内容必须是数组" }, { status: 400 });
    }

    await writeJson(filePath, data);
    return NextResponse.json({ ok: true, type, count: data.length });
  } catch (error) {
    return NextResponse.json({ error: "保存内容失败", detail: String(error) }, { status: 500 });
  }
}
