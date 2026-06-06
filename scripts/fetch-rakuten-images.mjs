/**
 * 楽天商品検索API（2026年新仕様）で各商品の画像URLを取得し、
 * src/data/products.json に `image`（と `affiliateUrl`）を書き戻すスクリプト。
 *
 * 楽天アフィリエイトとして商品画像を合法的に表示するための手段です。
 *
 * 2026年のインフラ刷新により:
 *   - エンドポイントが openapi.rakuten.co.jp に変更
 *   - applicationId（UUID形式）に加え accessKey が必須
 *   - アプリ種別「Webアプリケーション」は許可サイト(リファラ)でチェック
 *
 * 使い方:
 *   RAKUTEN_APP_ID=<UUID> \
 *   RAKUTEN_ACCESS_KEY=<アクセスキー> \
 *   [RAKUTEN_AFFILIATE_ID=<アフィリエイトID>] \
 *   [RAKUTEN_REFERER=https://xxx.pages.dev/] \
 *   node scripts/fetch-rakuten-images.mjs
 *
 * 認証情報は https://webservice.rakuten.co.jp/ のアプリ詳細で確認できます（無料）。
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = resolve(__dirname, "../src/data/products.json");

const APP_ID = process.env.RAKUTEN_APP_ID;
const ACCESS_KEY = process.env.RAKUTEN_ACCESS_KEY;
const AFFILIATE_ID = process.env.RAKUTEN_AFFILIATE_ID || "";
// アプリ種別「Webアプリケーション」の許可サイト(*.pages.dev 等)に一致させる Referer。
const REFERER =
  process.env.RAKUTEN_REFERER || "https://diet-supplement-ranking.pages.dev/";
const ENDPOINT =
  "https://openapi.rakuten.co.jp/ichibams/api/IchibaItem/Search/20220601";

if (!APP_ID || !ACCESS_KEY) {
  console.error(
    "✗ RAKUTEN_APP_ID と RAKUTEN_ACCESS_KEY の両方が必要です（2026年新仕様）。\n" +
      "  例) RAKUTEN_APP_ID=<UUID> RAKUTEN_ACCESS_KEY=<アクセスキー> \\\n" +
      "        node scripts/fetch-rakuten-images.mjs\n" +
      "  確認: https://webservice.rakuten.co.jp/ のアプリ詳細",
  );
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * 検索キーワードの候補を優先順に返す。
 * ブランド名を付けると0件になる商品があるため、商品名のみのフォールバックも用意する。
 */
function buildKeywords(product) {
  const brand = product.brand.replace(/[（(].*?[)）]/g, "").trim();
  return [`${brand} ${product.productName}`.trim(), product.productName.trim()];
}

/** 画像URLを高解像度化（_ex=128x128 → 400x400） */
function upscale(url) {
  if (!url) return url;
  return url.replace(/_ex=\d+x\d+/, "_ex=400x400");
}

async function queryRakuten(keyword) {
  const params = new URLSearchParams({
    applicationId: APP_ID,
    accessKey: ACCESS_KEY,
    keyword,
    hits: "5",
    imageFlag: "1",
    sort: "standard",
    format: "json",
  });
  if (AFFILIATE_ID) params.set("affiliateId", AFFILIATE_ID);

  // 新APIゲートウェイは Origin ヘッダーを必須とする（ブラウザ以外でも）。
  // accessKey はクエリパラメータで渡す（上記 params）。Referer は登録URLに関係なく可。
  const origin = REFERER.replace(/\/+$/, "");
  const res = await fetch(`${ENDPOINT}?${params}`, {
    headers: {
      Origin: origin,
      Referer: REFERER,
      "User-Agent": "Mozilla/5.0",
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} (${await res.text()})`);
  }
  const json = await res.json();
  return json.Items?.[0]?.Item ?? null;
}

async function searchImage(product) {
  const keywords = buildKeywords(product);
  for (let i = 0; i < keywords.length; i++) {
    const item = await queryRakuten(keywords[i]);
    if (item) {
      const img =
        item.mediumImageUrls?.[0]?.imageUrl ||
        item.smallImageUrls?.[0]?.imageUrl ||
        null;
      if (img) {
        return {
          image: upscale(img),
          affiliateUrl: item.affiliateUrl || item.itemUrl || null,
          matchedName: item.itemName,
        };
      }
    }
    if (i < keywords.length - 1) await sleep(1100); // 次の候補前にレート制限
  }
  return null;
}

async function main() {
  const products = JSON.parse(await readFile(DATA_PATH, "utf8"));
  let updated = 0;

  for (const product of products) {
    try {
      const result = await searchImage(product);
      if (result?.image) {
        product.image = result.image;
        if (result.affiliateUrl) product.affiliateUrl = result.affiliateUrl;
        updated++;
        console.log(`✓ #${product.rank} ${product.productName}`);
        console.log(`    → ${result.matchedName}`);
      } else {
        console.warn(`△ #${product.rank} ${product.productName}: 該当なし`);
      }
    } catch (e) {
      console.error(`✗ #${product.rank} ${product.productName}: ${e.message}`);
    }
    // 楽天APIのレート制限対策（約1req/秒）
    await sleep(1100);
  }

  await writeFile(DATA_PATH, JSON.stringify(products, null, 2) + "\n", "utf8");
  console.log(`\n完了: ${updated}/${products.length} 件に画像を設定しました。`);
  console.log("⚠ 取得結果は商品名で自動マッチングしています。誤マッチがないか確認してください。");
}

main();
