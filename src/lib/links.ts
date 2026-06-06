import type { Product } from "@/types/product";

/**
 * 商品の購入リンク情報を返す。
 * 楽天アフィリエイトリンク（affiliateUrl）があればそれを優先し、
 * 無ければ各ブランドの公式サイト（officialUrl）にフォールバックする。
 */
export function buyLink(product: Product) {
  const isRakuten = Boolean(product.affiliateUrl);
  return {
    url: product.affiliateUrl ?? product.officialUrl,
    isRakuten,
    label: isRakuten ? "楽天で見る" : "公式サイトを見る",
    // アフィリエイト（広告）リンクは rel="sponsored" を付与（Google 推奨）
    rel: isRakuten
      ? "sponsored noopener noreferrer"
      : "noopener noreferrer",
  };
}
