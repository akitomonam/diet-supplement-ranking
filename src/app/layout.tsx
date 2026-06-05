import type { Metadata } from "next";
import { Noto_Serif_JP, Noto_Sans_JP, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const notoSerifJp = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-noto-serif-jp",
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ダイエットサプリおすすめランキング2026｜人気12商品を徹底比較",
  description:
    "20〜30代女性におすすめのダイエットサプリを厳選比較。機能性表示食品を中心に、成分・価格・口コミを徹底調査したランキングをご紹介します。",
  openGraph: {
    title: "ダイエットサプリおすすめランキング2026",
    description:
      "人気ダイエットサプリ12商品を徹底比較。あなたにぴったりのサプリが見つかります。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      className={`${notoSerifJp.variable} ${notoSansJp.variable} ${cormorant.variable}`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "ダイエットサプリおすすめランキング2026",
              description:
                "20〜30代女性におすすめのダイエットサプリを厳選比較。機能性表示食品を中心に12商品を徹底調査。",
              dateModified: "2026-06-06",
              publisher: {
                "@type": "Organization",
                name: "ダイエットサプリランキング編集部",
              },
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
