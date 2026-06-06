# ダイエットサプリ おすすめランキング2026

20〜30代女性向けに、人気のダイエットサプリ12商品を成分・価格・口コミから比較する1ページ完結型のランキングサイトです。機能性表示食品を中心に、信頼できる比較情報を「モダン・クリニカル・ウェルネス」なデザインで提供します。

> ※ 効果には個人差があります。本サイトの情報は商品選びの参考用であり、効果・効能を保証するものではありません。

## ✨ 特徴

- **1ページ完結型ランディングページ** — ヒーロー → 選び方ガイド → TOP3 → 比較表 → 全商品レビュー → FAQ → フッター
- **モダン・クリニカル・ウェルネスUI** — コーラル/ミント/インクの配色、Sora 見出し、ガラス調カード、ピル型CTA
- **実商品写真** — 楽天商品検索API（楽天アフィリエイト）経由で全商品の実写真を掲載
- **楽天アフィリエイト対応** — CTAはアフィリエイトリンク（`rel="sponsored"`）、開示文を明記
- **SEO/構造化データ** — メタタグ・OGP・JSON-LD（WebPage）
- **静的エクスポート（SSG）** — 高速・低コスト。Cloudflare Pages 等にデプロイ可能
- **レスポンシブ＆アクセシブル** — モバイルファースト、セマンティックHTML、スクロールフェードイン

## 🛠 技術スタック

| 項目 | 採用 |
|------|------|
| フレームワーク | Next.js 16（App Router） |
| 言語 | TypeScript / React 19 |
| スタイリング | Tailwind CSS 3 |
| フォント | Sora（見出し）/ Noto Sans JP（本文） |
| レンダリング | SSG（`output: "export"`） |
| データ | JSON ファイル（`src/data/products.json`） |
| 商品画像 | 楽天商品検索API（2026年新仕様） |

## 🚀 セットアップ

```bash
npm install
npm run dev
# http://localhost:3000 を開く
```

その他のコマンド:

```bash
npm run build   # 本番ビルド（静的エクスポート → out/）
npm run start   # 本番サーバー起動
npm run lint    # ESLint
```

## 🖼 商品画像の取得（楽天商品検索API）

商品写真は `scripts/fetch-rakuten-images.mjs` で楽天商品検索APIから取得し、`src/data/products.json` の各商品に `image` / `affiliateUrl` を書き込みます。

### 事前準備

1. [楽天ウェブサービス](https://webservice.rakuten.co.jp/) でアプリを登録（無料）
   - アプリ種別は用途に応じて選択（サーバー実行なら **バックエンドサービス**＋IP許可、または **Webアプリケーション**＋許可サイト）
2. 発行された **アプリケーションID（UUID）** と **アクセスキー** を控える
3. （任意）楽天アフィリエイトIDを用意するとリンクがアフィリエイト化されます

> ⚠️ 楽天APIは2026年のインフラ刷新により、エンドポイントが `openapi.rakuten.co.jp` に変更され、`accessKey` と `Origin` ヘッダーが必須になりました。本スクリプトは新仕様に対応しています。

### 実行

```bash
RAKUTEN_APP_ID=<アプリケーションID> \
RAKUTEN_ACCESS_KEY=<アクセスキー> \
RAKUTEN_AFFILIATE_ID=<アフィリエイトID> \
RAKUTEN_REFERER=https://<あなたのサイト>.pages.dev/ \
npm run fetch:images
```

| 環境変数 | 必須 | 説明 |
|----------|------|------|
| `RAKUTEN_APP_ID` | ✅ | アプリケーションID（UUID形式） |
| `RAKUTEN_ACCESS_KEY` | ✅ | アクセスキー |
| `RAKUTEN_AFFILIATE_ID` | 任意 | 楽天アフィリエイトID（リンクのアフィリエイト化） |
| `RAKUTEN_REFERER` | 任意 | 許可サイトに一致させる Referer/Origin（Webアプリケーション種別で使用） |

> 🔒 認証情報は環境変数で渡すだけで、リポジトリには保存しません。
> 取得結果は商品名による自動マッチングのため、誤マッチがないか確認してください。

## 📁 ディレクトリ構成

```
src/
├── app/
│   ├── layout.tsx          # フォント・メタデータ・JSON-LD
│   ├── page.tsx            # メインページ（セクション組み立て）
│   └── globals.css         # Tailwind＋共有コンポーネントクラス
├── components/
│   ├── Header.tsx          # 固定ヘッダー（スクロールでガラス化）
│   ├── Hero.tsx            # ヒーロー
│   ├── SelectionGuide.tsx  # 選び方ガイド
│   ├── TopRanking.tsx      # TOP3（中央=1位を強調）
│   ├── ComparisonTable.tsx # 全商品比較表
│   ├── ProductList.tsx     # 全商品レビュー一覧
│   ├── ProductDetail.tsx   # 商品詳細カード
│   ├── ProductImage.tsx    # 商品画像（未取得時はプレースホルダー）
│   ├── FAQ.tsx             # FAQ（アコーディオン）
│   ├── Footer.tsx          # フッター（免責・アフィリ開示）
│   ├── RankBadge.tsx       # 順位バッジ
│   ├── StarRating.tsx      # 星評価
│   └── ScrollFadeIn.tsx    # スクロールアニメーション
├── data/
│   └── products.json       # 商品データ
├── lib/
│   └── links.ts            # 購入リンク（アフィリエイト優先）ヘルパー
└── types/
    └── product.ts          # Product 型定義
scripts/
└── fetch-rakuten-images.mjs # 楽天API 画像取得スクリプト
```

## 🌐 デプロイ

静的エクスポート（`output: "export"`）のため、`npm run build` で生成される `out/` を任意の静的ホスティングに配置できます。Cloudflare Pages の場合:

- ビルドコマンド: `npm run build`
- 出力ディレクトリ: `out`

## ⚖️ 免責・アフィリエイトについて

- 効果には個人差があります。価格・情報は調査時点のものです。
- 医薬品は用法・用量を守って正しくお使いください。
- 当サイトは楽天アフィリエイト等のアフィリエイトプログラムを利用しており、商品リンク経由のご購入で運営者が収益を得る場合があります。
