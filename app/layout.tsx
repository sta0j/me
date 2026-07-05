import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: "Freedom Ascent 自由跃迁 | Build wealth. Buy back your life.",
  description: "Freedom Ascent 自由跃迁，围绕财富自由、人生选择权、加密机会入口、风险边界和透明返佣构建你的自由系统。"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
