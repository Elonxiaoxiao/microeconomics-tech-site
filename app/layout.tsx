import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "微观经济学星图",
  description: "一个科技风的微观经济学概念介绍网站",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
