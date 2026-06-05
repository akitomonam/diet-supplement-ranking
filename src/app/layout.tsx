import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ダイエットサプリ ランキング | ココナラ",
  description: "20〜30代女性向けダイエットサプリメントランキングサイト",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
