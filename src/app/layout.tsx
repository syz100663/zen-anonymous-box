import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZEN 匿名提问箱",
  description: "有什么想问我的，都可以匿名告诉我。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
