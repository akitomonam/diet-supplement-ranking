# ダイエットサプリ ランキングサイト Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 20〜30代女性向けのダイエットサプリ比較ランキングサイトをNext.js + Tailwind CSSで構築し、Cloudflare Pagesにデプロイ可能な静的サイトを作る。

**Architecture:** Next.js App Router でSSG。商品データは `src/data/products.json` で管理し、ビルド時に静的HTMLを生成。1ページ完結型LP。`output: "export"` で静的出力し Cloudflare Pages へデプロイ。

**Tech Stack:** Next.js 14+, TypeScript, Tailwind CSS, Google Fonts (Noto Serif JP, Noto Sans JP, Cormorant Garamond)

---

## File Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # ルートレイアウト（フォント、メタデータ、JSON-LD）
│   │   ├── page.tsx            # メインページ（全セクション組み立て）
│   │   └── globals.css         # Tailwind directives + カスタムCSS変数 + アニメーション
│   ├── components/
│   │   ├── Hero.tsx            # ヒーローセクション
│   │   ├── SelectionGuide.tsx  # 選び方ガイド（4ポイント）
│   │   ├── TopRanking.tsx      # TOP3ランキングカード
│   │   ├── RankBadge.tsx       # ランキングバッジ（金銀銅 + 4位以下）
│   │   ├── StarRating.tsx      # 星評価コンポーネント
│   │   ├── ComparisonTable.tsx # 全12商品比較テーブル
│   │   ├── ProductList.tsx     # 全商品詳細レビュー一覧
│   │   ├── ProductDetail.tsx   # 個別商品詳細カード
│   │   ├── FAQ.tsx             # FAQアコーディオン
│   │   ├── Footer.tsx          # フッター（免責事項 + 運営者情報）
│   │   └── ScrollFadeIn.tsx    # スクロールフェードインラッパー（Intersection Observer）
│   ├── data/
│   │   └── products.json       # 12商品の実データ
│   └── types/
│       └── product.ts          # Product型定義
├── public/
│   └── images/                 # プレースホルダー画像用ディレクトリ
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── .gitignore
```

---

### Task 1: プロジェクトの初期化

**Files:**
- Create: `package.json`, `next.config.ts`, `tailwind.config.ts`, `tsconfig.json`, `src/app/globals.css`, `.gitignore`

- [ ] **Step 1: Next.jsプロジェクトを作成**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

選択肢がインタラクティブに出る場合：Turbopack=No

- [ ] **Step 2: next.config.tsを静的出力用に設定**

`next.config.ts` を以下に置き換える:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

- [ ] **Step 3: tailwind.config.tsにカスタムカラーとフォントを追加**

`tailwind.config.ts` を以下に置き換える:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FDF8F3",
        "warm-white": "#FEFCFA",
        charcoal: "#2D2A26",
        "warm-gray": "#6B6560",
        terracotta: "#C4704B",
        "terracotta-deep": "#A85A38",
        "dark-green": "#2E4A3E",
        gold: "#D4A853",
        silver: "#A8A8A8",
        bronze: "#CD7F32",
        sage: "#7A9E7E",
      },
      fontFamily: {
        serif: ["var(--font-noto-serif-jp)", "serif"],
        sans: ["var(--font-noto-sans-jp)", "sans-serif"],
        accent: ["var(--font-cormorant)", "serif"],
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        shimmer: "shimmer 2s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 4: globals.cssを設定**

`src/app/globals.css` を以下に置き換える:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }

  body {
    @apply bg-cream text-charcoal;
  }

  ::selection {
    @apply bg-terracotta/20 text-charcoal;
  }
}

@layer components {
  .section-container {
    @apply mx-auto max-w-[1200px] px-5 md:px-8;
  }

  .cta-button {
    @apply inline-block rounded-full bg-terracotta px-8 py-3.5 font-sans text-sm font-bold tracking-wide text-white transition-all duration-300 hover:bg-terracotta-deep hover:scale-[1.03] hover:shadow-lg active:scale-[0.98];
  }

  .section-heading {
    @apply font-serif text-2xl md:text-3xl font-bold text-dark-green mb-2;
  }

  .card {
    @apply rounded-2xl bg-white shadow-sm border border-stone-100 overflow-hidden transition-shadow duration-300 hover:shadow-md;
  }
}

/* Noise texture overlay for hero */
.noise-overlay {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
  background-repeat: repeat;
}
```

- [ ] **Step 5: ビルドが通ることを確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

Expected: ビルド成功

- [ ] **Step 6: git init & 初回コミット**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio
git init
git add -A
git commit -m "chore: initialize Next.js project with Tailwind CSS"
```

---

### Task 2: 型定義とデータ作成

**Files:**
- Create: `src/types/product.ts`
- Create: `src/data/products.json`

- [ ] **Step 1: TypeScript型定義を作成**

`src/types/product.ts`:

```typescript
export interface ProductPrice {
  regularPrice: number | null;
  regularPriceNote: string;
  subscriptionPrice: number | null;
  subscriptionNote: string;
  firstOrderDiscount: string | null;
}

export interface Product {
  id: number;
  rank: number;
  category: string;
  productName: string;
  brand: string;
  manufacturer: string;
  officialUrl: string;
  price: ProductPrice;
  keyIngredients: string[];
  features: string[];
  rating: number;
  reviewSummary: string;
  subscriptionRestriction: string;
  dosage: string;
  certification: string;
  pros: string[];
  cons: string[];
}
```

- [ ] **Step 2: 商品データJSONを作成**

`src/data/products.json` を作成する。既存の調査データ `diet_supplements_japan_2024_2026.json` をベースに、`Product`型に合致する形に変換する。全12商品分。

各商品に `rank`（1〜12）、`rating`（編集部評価、4.8〜3.2の範囲）、`pros`（メリット3つ）、`cons`（デメリット2つ）を追加する。

ランキング順:
1. 大人のカロリミット (rating: 4.8)
2. 内脂サポート (rating: 4.7)
3. メタバリア プレミアムEX (rating: 4.6)
4. スリリンファイア (rating: 4.5)
5. シボヘール (rating: 4.3)
6. ナイシメンテGOLD (rating: 4.2)
7. DHC ダイエットパワー (rating: 4.0)
8. サントリー 黒烏龍茶 (rating: 3.9)
9. ツムラ漢方 防風通聖散 (rating: 3.8)
10. 1本満足バー プロテインチョコ (rating: 3.6)
11. やさい酵素 (rating: 3.4)
12. 酵水素328選 生サプリメント燃 (rating: 3.2)

データ例（1位）:

```json
{
  "id": 1,
  "rank": 1,
  "category": "糖質・脂質カット",
  "productName": "大人のカロリミット",
  "brand": "FANCL（ファンケル）",
  "manufacturer": "株式会社ファンケル",
  "officialUrl": "https://www.fancl.co.jp/healthy/item/5889a/",
  "price": {
    "regularPrice": 2800,
    "regularPriceNote": "30回分（税込）",
    "subscriptionPrice": 2520,
    "subscriptionNote": "定期便で約10%OFF",
    "firstOrderDiscount": "初回10%OFF（定期便）"
  },
  "keyIngredients": [
    "桑の葉イミノシュガー",
    "キトサン",
    "茶花サポニン",
    "ブラックジンジャー由来ポリメトキシフラボン"
  ],
  "features": [
    "機能性表示食品（届出番号：E864）",
    "累計販売1億袋突破のロングセラー",
    "食事の糖・脂肪の吸収を抑える",
    "BMI高めの方の腹部脂肪を減らす機能"
  ],
  "rating": 4.8,
  "reviewSummary": "リピート購入者多数。累計1億袋突破の定番人気商品。便通改善の声も。",
  "subscriptionRestriction": "回数縛りなし。定期便解約は次回発送日前に手続き。",
  "dosage": "1回3粒、食事の直前に摂取",
  "certification": "機能性表示食品",
  "pros": [
    "累計1億袋突破の圧倒的な実績と信頼性",
    "糖・脂肪の吸収抑制＋脂肪代謝促進のW機能",
    "1日約93円のコスパの良さ"
  ],
  "cons": [
    "即効性は期待できず継続が必要",
    "食事前に飲む習慣づけが必要"
  ]
}
```

残り11商品も同様に、調査データから変換して全量作成する。

- [ ] **Step 3: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

Expected: ビルド成功

- [ ] **Step 4: コミット**

```bash
git add src/types/product.ts src/data/products.json
git commit -m "feat: add product type definitions and 12 product data entries"
```

---

### Task 3: レイアウトとフォント設定

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: layout.tsxにGoogle Fontsとメタデータを設定**

`src/app/layout.tsx` を以下に置き換える:

```tsx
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
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

Expected: ビルド成功

- [ ] **Step 3: コミット**

```bash
git add src/app/layout.tsx
git commit -m "feat: configure layout with Google Fonts and SEO metadata"
```

---

### Task 4: 共通コンポーネント（RankBadge, StarRating, ScrollFadeIn）

**Files:**
- Create: `src/components/RankBadge.tsx`
- Create: `src/components/StarRating.tsx`
- Create: `src/components/ScrollFadeIn.tsx`

- [ ] **Step 1: RankBadge コンポーネントを作成**

`src/components/RankBadge.tsx`:

```tsx
type Props = {
  rank: number;
  size?: "sm" | "lg";
};

const rankStyles: Record<number, string> = {
  1: "bg-gradient-to-br from-yellow-300 via-gold to-yellow-500 text-white shadow-lg shadow-gold/30 animate-shimmer",
  2: "bg-gradient-to-br from-gray-200 via-silver to-gray-400 text-white shadow-lg shadow-silver/30",
  3: "bg-gradient-to-br from-orange-300 via-bronze to-orange-500 text-white shadow-lg shadow-bronze/30",
};

export default function RankBadge({ rank, size = "sm" }: Props) {
  const base = rankStyles[rank] ?? "bg-warm-gray text-white";
  const sizeClass =
    size === "lg"
      ? "w-14 h-14 text-xl"
      : "w-9 h-9 text-sm";

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-accent font-bold ${base} ${sizeClass}`}
      aria-label={`第${rank}位`}
    >
      {rank}
    </span>
  );
}
```

- [ ] **Step 2: StarRating コンポーネントを作成**

`src/components/StarRating.tsx`:

```tsx
type Props = {
  rating: number;
  showNumber?: boolean;
};

export default function StarRating({ rating, showNumber = true }: Props) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.3;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <span className="inline-flex items-center gap-1" aria-label={`評価: ${rating}点（5点満点）`}>
      <span className="flex gap-0.5 text-gold">
        {Array.from({ length: full }, (_, i) => (
          <svg key={`f${i}`} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
            <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.27l-4.77 2.5.91-5.33L2.27 6.62l5.34-.78z" />
          </svg>
        ))}
        {hasHalf && (
          <svg className="h-4 w-4" viewBox="0 0 20 20">
            <defs>
              <linearGradient id={`half-${rating}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#E5E7EB" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#half-${rating})`}
              d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.27l-4.77 2.5.91-5.33L2.27 6.62l5.34-.78z"
            />
          </svg>
        )}
        {Array.from({ length: empty }, (_, i) => (
          <svg key={`e${i}`} className="h-4 w-4 fill-gray-200" viewBox="0 0 20 20">
            <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.27l-4.77 2.5.91-5.33L2.27 6.62l5.34-.78z" />
          </svg>
        ))}
      </span>
      {showNumber && (
        <span className="ml-1 font-accent text-base font-semibold text-charcoal">
          {rating.toFixed(1)}
        </span>
      )}
    </span>
  );
}
```

- [ ] **Step 3: ScrollFadeIn コンポーネントを作成**

`src/components/ScrollFadeIn.tsx`:

```tsx
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export default function ScrollFadeIn({ children, delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 4: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

Expected: ビルド成功

- [ ] **Step 5: コミット**

```bash
git add src/components/RankBadge.tsx src/components/StarRating.tsx src/components/ScrollFadeIn.tsx
git commit -m "feat: add RankBadge, StarRating, and ScrollFadeIn components"
```

---

### Task 5: Hero セクション

**Files:**
- Create: `src/components/Hero.tsx`

- [ ] **Step 1: Hero コンポーネントを作成**

`src/components/Hero.tsx`:

```tsx
import ScrollFadeIn from "./ScrollFadeIn";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream via-[#f5ede4] to-cream py-20 md:py-32">
      {/* Decorative elements */}
      <div className="noise-overlay pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-terracotta/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-sage/10 blur-3xl" />

      <div className="section-container relative text-center">
        <ScrollFadeIn>
          <p className="mb-4 font-accent text-sm tracking-[0.3em] text-warm-gray uppercase">
            Supplement Ranking 2026
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn delay={100}>
          <h1 className="font-serif text-3xl font-bold leading-tight text-dark-green md:text-5xl lg:text-6xl">
            ダイエットサプリ
            <br className="md:hidden" />
            おすすめランキング
          </h1>
        </ScrollFadeIn>

        <ScrollFadeIn delay={200}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-warm-gray md:text-lg">
            管理栄養士監修のもと、人気のダイエットサプリ
            <strong className="text-charcoal">12商品</strong>を
            成分・価格・口コミから徹底比較。
            <br className="hidden md:block" />
            あなたにぴったりの一品が見つかります。
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn delay={300}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-warm-gray">
            <span className="rounded-full bg-sage/15 px-3 py-1 font-medium text-dark-green">
              機能性表示食品中心
            </span>
            <span className="rounded-full bg-terracotta/10 px-3 py-1 font-medium text-terracotta-deep">
              全12商品比較
            </span>
            <span className="rounded-full border border-stone-200 px-3 py-1">
              2026年6月更新
            </span>
          </div>
        </ScrollFadeIn>

        <ScrollFadeIn delay={400}>
          <a href="#ranking" className="cta-button mt-10 inline-block">
            ランキングを見る
          </a>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

- [ ] **Step 3: コミット**

```bash
git add src/components/Hero.tsx
git commit -m "feat: add Hero section component"
```

---

### Task 6: SelectionGuide セクション

**Files:**
- Create: `src/components/SelectionGuide.tsx`

- [ ] **Step 1: SelectionGuide コンポーネントを作成**

`src/components/SelectionGuide.tsx`:

```tsx
import ScrollFadeIn from "./ScrollFadeIn";

const guides = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    title: "認証をチェック",
    description: "「機能性表示食品」や「トクホ」など、国に届出・許可された商品は科学的根拠があり安心です。",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: "成分を理解する",
    description: "「糖の吸収を抑える」「脂肪を燃焼させる」など、成分の作用メカニズムを理解して自分に合ったタイプを選びましょう。",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "コスパで比較",
    description: "1日あたりの費用で比較するのがポイント。初回割引に惑わされず、継続時の価格も確認しましょう。",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
    title: "定期縛りを確認",
    description: "「初回○○円」でも最低3回継続必須の場合も。回数縛りなし・いつでも解約可能な商品が安心です。",
  },
];

export default function SelectionGuide() {
  return (
    <section className="bg-warm-white py-16 md:py-24">
      <div className="section-container">
        <ScrollFadeIn>
          <h2 className="section-heading text-center">
            失敗しないダイエットサプリの選び方
          </h2>
          <p className="mx-auto mb-12 max-w-lg text-center text-sm text-warm-gray">
            購入前にチェックすべき4つのポイント
          </p>
        </ScrollFadeIn>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((g, i) => (
            <ScrollFadeIn key={i} delay={i * 100}>
              <div className="card group p-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-sage/10 text-dark-green transition-colors group-hover:bg-sage/20">
                  {g.icon}
                </div>
                <h3 className="mb-2 font-serif text-lg font-bold text-dark-green">
                  {g.title}
                </h3>
                <p className="text-sm leading-relaxed text-warm-gray">
                  {g.description}
                </p>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

- [ ] **Step 3: コミット**

```bash
git add src/components/SelectionGuide.tsx
git commit -m "feat: add SelectionGuide section component"
```

---

### Task 7: TopRanking セクション（TOP3）

**Files:**
- Create: `src/components/TopRanking.tsx`

- [ ] **Step 1: TopRanking コンポーネントを作成**

`src/components/TopRanking.tsx`:

```tsx
import type { Product } from "@/types/product";
import RankBadge from "./RankBadge";
import StarRating from "./StarRating";
import ScrollFadeIn from "./ScrollFadeIn";

type Props = {
  products: Product[];
};

function formatPrice(price: number | null): string {
  if (price === null) return "—";
  return `¥${price.toLocaleString()}`;
}

export default function TopRanking({ products }: Props) {
  const top3 = products.filter((p) => p.rank <= 3).sort((a, b) => a.rank - b.rank);

  return (
    <section id="ranking" className="py-16 md:py-24">
      <div className="section-container">
        <ScrollFadeIn>
          <h2 className="section-heading text-center">
            おすすめランキング TOP3
          </h2>
          <p className="mx-auto mb-12 max-w-lg text-center text-sm text-warm-gray">
            成分・価格・口コミを総合評価して厳選
          </p>
        </ScrollFadeIn>

        <div className="grid gap-8 lg:grid-cols-3">
          {top3.map((product, i) => (
            <ScrollFadeIn key={product.id} delay={i * 150}>
              <div className={`card relative flex flex-col p-6 ${product.rank === 1 ? "ring-2 ring-gold/40" : ""}`}>
                {/* Rank badge */}
                <div className="absolute -top-4 left-6">
                  <RankBadge rank={product.rank} size="lg" />
                </div>

                {/* Header */}
                <div className="mt-6">
                  <span className="mb-1 inline-block rounded-full bg-sage/15 px-2.5 py-0.5 text-[11px] font-medium text-dark-green">
                    {product.certification}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-bold text-dark-green">
                    {product.productName}
                  </h3>
                  <p className="text-sm text-warm-gray">{product.brand}</p>
                </div>

                {/* Rating */}
                <div className="mt-3">
                  <StarRating rating={product.rating} />
                </div>

                {/* Price */}
                <div className="mt-4 rounded-xl bg-cream p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-warm-gray">通常価格</span>
                    <span className="font-accent text-lg font-semibold text-charcoal">
                      {formatPrice(product.price.regularPrice)}
                      <span className="ml-1 text-xs font-normal text-warm-gray">
                        {product.price.regularPriceNote}
                      </span>
                    </span>
                  </div>
                  {product.price.firstOrderDiscount && (
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-xs text-terracotta font-medium">初回割引</span>
                      <span className="font-accent text-base font-semibold text-terracotta">
                        {product.price.firstOrderDiscount}
                      </span>
                    </div>
                  )}
                </div>

                {/* Features */}
                <ul className="mt-4 flex-1 space-y-2">
                  {product.features.slice(0, 3).map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-sm text-charcoal">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={product.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-button mt-6 text-center"
                >
                  公式サイトはこちら
                </a>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

- [ ] **Step 3: コミット**

```bash
git add src/components/TopRanking.tsx
git commit -m "feat: add TopRanking section with TOP3 product cards"
```

---

### Task 8: ComparisonTable セクション

**Files:**
- Create: `src/components/ComparisonTable.tsx`

- [ ] **Step 1: ComparisonTable コンポーネントを作成**

`src/components/ComparisonTable.tsx`:

```tsx
import type { Product } from "@/types/product";
import RankBadge from "./RankBadge";
import StarRating from "./StarRating";
import ScrollFadeIn from "./ScrollFadeIn";

type Props = {
  products: Product[];
};

function formatPrice(price: number | null): string {
  if (price === null) return "—";
  return `¥${price.toLocaleString()}`;
}

export default function ComparisonTable({ products }: Props) {
  const sorted = [...products].sort((a, b) => a.rank - b.rank);

  return (
    <section className="bg-warm-white py-16 md:py-24">
      <div className="section-container">
        <ScrollFadeIn>
          <h2 className="section-heading text-center">全12商品 比較表</h2>
          <p className="mx-auto mb-10 max-w-lg text-center text-sm text-warm-gray">
            価格・認証・定期縛りを一覧で比較
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn>
          <div className="overflow-x-auto rounded-2xl border border-stone-100 bg-white shadow-sm">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-100 bg-cream/50">
                  <th className="px-4 py-3 font-serif font-bold text-dark-green">順位</th>
                  <th className="px-4 py-3 font-serif font-bold text-dark-green">商品名</th>
                  <th className="px-4 py-3 font-serif font-bold text-dark-green">カテゴリ</th>
                  <th className="px-4 py-3 font-serif font-bold text-dark-green">通常価格</th>
                  <th className="px-4 py-3 font-serif font-bold text-dark-green">初回割引</th>
                  <th className="px-4 py-3 font-serif font-bold text-dark-green">認証</th>
                  <th className="px-4 py-3 font-serif font-bold text-dark-green">定期縛り</th>
                  <th className="px-4 py-3 font-serif font-bold text-dark-green">評価</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-stone-50 transition-colors hover:bg-cream/30"
                  >
                    <td className="px-4 py-3">
                      <RankBadge rank={p.rank} />
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={p.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-dark-green underline decoration-sage/30 underline-offset-2 hover:decoration-sage"
                      >
                        {p.productName}
                      </a>
                      <span className="block text-xs text-warm-gray">{p.brand}</span>
                    </td>
                    <td className="px-4 py-3 text-warm-gray">{p.category}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-accent font-semibold">
                      {formatPrice(p.price.regularPrice)}
                      <span className="block text-[11px] font-normal text-warm-gray">
                        {p.price.regularPriceNote}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-terracotta text-xs font-medium">
                      {p.price.firstOrderDiscount ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-sage/15 px-2 py-0.5 text-[11px] font-medium text-dark-green">
                        {p.certification}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-warm-gray">
                      {p.subscriptionRestriction.includes("縛りなし") ? (
                        <span className="font-medium text-sage">縛りなし</span>
                      ) : (
                        p.subscriptionRestriction.slice(0, 20) + "…"
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <StarRating rating={p.rating} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

- [ ] **Step 3: コミット**

```bash
git add src/components/ComparisonTable.tsx
git commit -m "feat: add ComparisonTable section with all 12 products"
```

---

### Task 9: ProductDetail + ProductList セクション

**Files:**
- Create: `src/components/ProductDetail.tsx`
- Create: `src/components/ProductList.tsx`

- [ ] **Step 1: ProductDetail コンポーネントを作成**

`src/components/ProductDetail.tsx`:

```tsx
import type { Product } from "@/types/product";
import RankBadge from "./RankBadge";
import StarRating from "./StarRating";

type Props = {
  product: Product;
};

function formatPrice(price: number | null): string {
  if (price === null) return "—";
  return `¥${price.toLocaleString()}`;
}

export default function ProductDetail({ product }: Props) {
  const isTop3 = product.rank <= 3;

  return (
    <article id={`product-${product.rank}`} className="card overflow-visible">
      {/* Header */}
      <div className={`flex items-start gap-4 p-6 pb-4 ${isTop3 ? "bg-gradient-to-r from-cream to-transparent" : ""}`}>
        <RankBadge rank={product.rank} size={isTop3 ? "lg" : "sm"} />
        <div className="flex-1">
          <span className="mb-1 inline-block rounded-full bg-sage/15 px-2.5 py-0.5 text-[11px] font-medium text-dark-green">
            {product.certification}
          </span>
          <h3 className="mt-1 font-serif text-xl font-bold text-dark-green md:text-2xl">
            {product.productName}
          </h3>
          <p className="text-sm text-warm-gray">
            {product.brand} ／ {product.category}
          </p>
          <div className="mt-2">
            <StarRating rating={product.rating} />
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-6 pt-2 md:grid-cols-2">
        {/* Left: Price + Ingredients */}
        <div className="space-y-4">
          {/* Price block */}
          <div className="rounded-xl bg-cream p-4">
            <h4 className="mb-2 font-serif text-sm font-bold text-dark-green">価格情報</h4>
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-warm-gray">通常価格</dt>
                <dd className="font-accent font-semibold">{formatPrice(product.price.regularPrice)} <span className="text-xs font-normal text-warm-gray">{product.price.regularPriceNote}</span></dd>
              </div>
              {product.price.subscriptionPrice && (
                <div className="flex justify-between">
                  <dt className="text-warm-gray">定期便</dt>
                  <dd className="font-accent font-semibold">{formatPrice(product.price.subscriptionPrice)} <span className="text-xs font-normal text-warm-gray">{product.price.subscriptionNote}</span></dd>
                </div>
              )}
              {product.price.firstOrderDiscount && (
                <div className="flex justify-between">
                  <dt className="font-medium text-terracotta">初回割引</dt>
                  <dd className="font-accent font-semibold text-terracotta">{product.price.firstOrderDiscount}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Ingredients */}
          <div>
            <h4 className="mb-2 font-serif text-sm font-bold text-dark-green">主要成分</h4>
            <div className="flex flex-wrap gap-1.5">
              {product.keyIngredients.map((ing, i) => (
                <span key={i} className="rounded-full border border-stone-200 bg-white px-2.5 py-1 text-xs text-charcoal">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          {/* Dosage */}
          <p className="text-xs text-warm-gray">
            <span className="font-medium text-charcoal">飲み方：</span>{product.dosage}
          </p>
        </div>

        {/* Right: Pros/Cons + Review + CTA */}
        <div className="space-y-4">
          {/* Pros */}
          <div>
            <h4 className="mb-2 font-serif text-sm font-bold text-sage">メリット</h4>
            <ul className="space-y-1.5">
              {product.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 text-sage">◎</span>
                  {pro}
                </li>
              ))}
            </ul>
          </div>

          {/* Cons */}
          <div>
            <h4 className="mb-2 font-serif text-sm font-bold text-warm-gray">デメリット</h4>
            <ul className="space-y-1.5">
              {product.cons.map((con, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-warm-gray">
                  <span className="mt-0.5">△</span>
                  {con}
                </li>
              ))}
            </ul>
          </div>

          {/* Review summary */}
          <div className="rounded-xl border border-stone-100 bg-warm-white p-4">
            <h4 className="mb-1 font-serif text-sm font-bold text-dark-green">口コミまとめ</h4>
            <p className="text-sm leading-relaxed text-warm-gray">{product.reviewSummary}</p>
          </div>

          {/* Subscription info */}
          <p className="text-xs text-warm-gray">
            <span className="font-medium text-charcoal">定期購入：</span>
            {product.subscriptionRestriction}
          </p>

          {/* CTA */}
          <a
            href={product.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button block text-center"
          >
            公式サイトで詳細を見る
          </a>
        </div>
      </div>
    </article>
  );
}
```

- [ ] **Step 2: ProductList コンポーネントを作成**

`src/components/ProductList.tsx`:

```tsx
import type { Product } from "@/types/product";
import ProductDetail from "./ProductDetail";
import ScrollFadeIn from "./ScrollFadeIn";

type Props = {
  products: Product[];
};

export default function ProductList({ products }: Props) {
  const sorted = [...products].sort((a, b) => a.rank - b.rank);

  return (
    <section className="py-16 md:py-24">
      <div className="section-container">
        <ScrollFadeIn>
          <h2 className="section-heading text-center">全商品 詳細レビュー</h2>
          <p className="mx-auto mb-12 max-w-lg text-center text-sm text-warm-gray">
            1位〜12位まで、各商品の特徴を徹底解説
          </p>
        </ScrollFadeIn>

        <div className="space-y-8">
          {sorted.map((product, i) => (
            <ScrollFadeIn key={product.id} delay={Math.min(i * 50, 300)}>
              <ProductDetail product={product} />
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

- [ ] **Step 4: コミット**

```bash
git add src/components/ProductDetail.tsx src/components/ProductList.tsx
git commit -m "feat: add ProductDetail and ProductList components for full reviews"
```

---

### Task 10: FAQ セクション

**Files:**
- Create: `src/components/FAQ.tsx`

- [ ] **Step 1: FAQ コンポーネントを作成**

`src/components/FAQ.tsx`:

```tsx
"use client";

import { useState } from "react";
import ScrollFadeIn from "./ScrollFadeIn";

const faqData = [
  {
    q: "ダイエットサプリは本当に効果がありますか？",
    a: "機能性表示食品やトクホは、科学的根拠に基づいて効果が報告されています。ただし、サプリだけで痩せるわけではなく、バランスの良い食事と適度な運動を組み合わせることが大切です。効果には個人差があります。",
  },
  {
    q: "副作用はありますか？",
    a: "一般的なサプリメントは食品に分類されるため、用法・用量を守れば大きな副作用は報告されていません。ただし、体質によってはお腹がゆるくなることがあります。医薬品（防風通聖散など）は用法・用量を厳守してください。持病のある方や妊娠中の方は、医師に相談の上で使用してください。",
  },
  {
    q: "どのタイミングで飲むのが効果的ですか？",
    a: "商品によって異なります。「糖・脂肪の吸収を抑える」タイプは食事の直前〜食事中に。燃焼系は活動前（朝や運動前）に飲むのが推奨されています。各商品の用法をご確認ください。",
  },
  {
    q: "効果が出るまでどのくらいかかりますか？",
    a: "一般的に3ヶ月程度の継続が推奨されています。即効性を期待するものではなく、生活習慣の改善と合わせて継続的に取り組むことが重要です。",
  },
  {
    q: "定期購入は解約できますか？",
    a: "本ランキングで紹介している商品の多くは「回数縛りなし」で、いつでも解約可能です。ただし、解約手続きの方法や期限は商品によって異なりますので、購入前に必ず公式サイトで確認してください。",
  },
  {
    q: "機能性表示食品とトクホの違いは何ですか？",
    a: "トクホ（特定保健用食品）は国の審査・許可を受けた商品です。機能性表示食品は企業の責任で科学的根拠を届け出たもので、国の審査はありません。どちらも一定の科学的根拠がありますが、トクホのほうが審査基準は厳しいとされています。",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-warm-white py-16 md:py-24">
      <div className="section-container max-w-3xl">
        <ScrollFadeIn>
          <h2 className="section-heading text-center">よくある質問</h2>
          <p className="mx-auto mb-10 max-w-lg text-center text-sm text-warm-gray">
            ダイエットサプリに関するよくある疑問にお答えします
          </p>
        </ScrollFadeIn>

        <div className="space-y-3">
          {faqData.map((item, i) => (
            <ScrollFadeIn key={i} delay={i * 80}>
              <div className="card">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={openIndex === i}
                >
                  <span className="font-serif text-sm font-bold text-dark-green md:text-base">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 text-warm-gray transition-transform duration-300 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === i ? "max-h-96 pb-5" : "max-h-0"
                  }`}
                >
                  <p className="px-5 text-sm leading-relaxed text-warm-gray">
                    {item.a}
                  </p>
                </div>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

- [ ] **Step 3: コミット**

```bash
git add src/components/FAQ.tsx
git commit -m "feat: add FAQ accordion section"
```

---

### Task 11: Footer セクション

**Files:**
- Create: `src/components/Footer.tsx`

- [ ] **Step 1: Footer コンポーネントを作成**

`src/components/Footer.tsx`:

```tsx
export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-cream py-12">
      <div className="section-container">
        {/* Disclaimer */}
        <div className="mb-8 rounded-xl border border-stone-200 bg-warm-white p-6">
          <h3 className="mb-3 font-serif text-sm font-bold text-dark-green">
            免責事項
          </h3>
          <ul className="space-y-1.5 text-xs leading-relaxed text-warm-gray">
            <li>※ 効果には個人差があります。</li>
            <li>※ 本サイトの情報は個人の感想であり、効果・効能を保証するものではありません。</li>
            <li>※ 価格は調査時点（2026年6月）のものです。最新情報は各公式サイトをご確認ください。</li>
            <li>※ 医薬品は用法・用量を守り、正しくお使いください。</li>
            <li>※ 本サイトはアフィリエイトプログラムに参加している場合があります。</li>
          </ul>
        </div>

        {/* Site info */}
        <div className="text-center text-xs text-warm-gray">
          <p className="font-serif text-sm font-bold text-dark-green">
            ダイエットサプリおすすめランキング
          </p>
          <p className="mt-2">運営者情報 ｜ お問い合わせ</p>
          <p className="mt-4 font-accent">
            &copy; 2026 Diet Supplement Ranking. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

- [ ] **Step 3: コミット**

```bash
git add src/components/Footer.tsx
git commit -m "feat: add Footer with disclaimer and site info"
```

---

### Task 12: メインページの組み立て

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: page.tsxで全セクションを組み立てる**

`src/app/page.tsx` を以下に置き換える:

```tsx
import products from "@/data/products.json";
import type { Product } from "@/types/product";
import Hero from "@/components/Hero";
import SelectionGuide from "@/components/SelectionGuide";
import TopRanking from "@/components/TopRanking";
import ComparisonTable from "@/components/ComparisonTable";
import ProductList from "@/components/ProductList";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  const typedProducts = products as Product[];

  return (
    <>
      <Hero />
      <SelectionGuide />
      <TopRanking products={typedProducts} />
      <ComparisonTable products={typedProducts} />
      <ProductList products={typedProducts} />
      <FAQ />
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

Expected: ビルド成功。`out/` ディレクトリに静的HTMLが生成される。

- [ ] **Step 3: コミット**

```bash
git add src/app/page.tsx
git commit -m "feat: assemble all sections into main page"
```

---

### Task 13: JSON-LD 構造化データ追加

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: layout.tsxにJSON-LDスクリプトを追加**

`src/app/layout.tsx` の `<body>` タグの中、`{children}` の前に以下を追加:

```tsx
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
```

- [ ] **Step 2: ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

- [ ] **Step 3: コミット**

```bash
git add src/app/layout.tsx
git commit -m "feat: add JSON-LD structured data for SEO"
```

---

### Task 14: 最終ビルド確認とクリーンアップ

**Files:**
- Delete: `diet_supplements_japan_2024_2026.json`（ルート直下の調査用ファイル）

- [ ] **Step 1: 調査用JSONを削除**

```bash
rm /data/data/com.termux/files/home/coconara/portfolio/diet_supplements_japan_2024_2026.json
```

- [ ] **Step 2: 最終ビルド確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npm run build
```

Expected: ビルド成功。`out/` に `index.html` が生成されている。

- [ ] **Step 3: 静的出力の確認**

```bash
ls -la /data/data/com.termux/files/home/coconara/portfolio/out/
```

Expected: `index.html`, `_next/` ディレクトリ等が存在する。

- [ ] **Step 4: dev serverで表示確認**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio && npx serve out -p 3000
```

ブラウザで `http://localhost:3000` にアクセスし、全セクションが正しく表示されることを確認。

- [ ] **Step 5: 最終コミット**

```bash
cd /data/data/com.termux/files/home/coconara/portfolio
git add -A
git commit -m "chore: cleanup research data, finalize build"
```
