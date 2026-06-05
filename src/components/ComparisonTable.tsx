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
                      {p.subscriptionRestriction.includes("縛りなし") || p.subscriptionRestriction.includes("なし（都度") ? (
                        <span className="font-medium text-sage">縛りなし</span>
                      ) : (
                        p.subscriptionRestriction.length > 20
                          ? p.subscriptionRestriction.slice(0, 20) + "…"
                          : p.subscriptionRestriction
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
