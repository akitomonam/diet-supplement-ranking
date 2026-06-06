import type { Product } from "@/types/product";
import RankBadge from "./RankBadge";
import StarRating from "./StarRating";
import ProductImage from "./ProductImage";
import { buyLink } from "@/lib/links";

type Props = {
  product: Product;
};

function formatPrice(price: number | null): string {
  if (price === null) return "—";
  return `¥${price.toLocaleString()}`;
}

export default function ProductDetail({ product }: Props) {
  const isTop3 = product.rank <= 3;
  const link = buyLink(product);

  return (
    <article id={`product-${product.rank}`} className="card overflow-visible">
      <div className={`flex items-start gap-4 p-6 pb-4 ${isTop3 ? "bg-gradient-to-r from-cream to-transparent" : ""}`}>
        <RankBadge rank={product.rank} size={isTop3 ? "lg" : "sm"} />
        <div className="shrink-0 overflow-hidden rounded-2xl bg-cloud">
          <ProductImage
            src={product.image}
            alt={product.productName}
            className={isTop3 ? "h-24 w-24" : "h-16 w-16"}
          />
        </div>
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
        <div className="space-y-4">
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

          <p className="text-xs text-warm-gray">
            <span className="font-medium text-charcoal">飲み方：</span>{product.dosage}
          </p>
        </div>

        <div className="space-y-4">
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

          <div className="rounded-xl border border-stone-100 bg-warm-white p-4">
            <h4 className="mb-1 font-serif text-sm font-bold text-dark-green">口コミまとめ</h4>
            <p className="text-sm leading-relaxed text-warm-gray">{product.reviewSummary}</p>
          </div>

          <p className="text-xs text-warm-gray">
            <span className="font-medium text-charcoal">定期購入：</span>
            {product.subscriptionRestriction}
          </p>

          <a
            href={link.url}
            target="_blank"
            rel={link.rel}
            className="cta-button block text-center"
          >
            {link.isRakuten ? "楽天で詳細・価格を見る" : "公式サイトで詳細を見る"}
          </a>
        </div>
      </div>
    </article>
  );
}
