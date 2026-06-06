import type { Product } from "@/types/product";
import RankBadge from "./RankBadge";
import StarRating from "./StarRating";
import ScrollFadeIn from "./ScrollFadeIn";
import ProductImage from "./ProductImage";
import { buyLink } from "@/lib/links";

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
    <section id="compare" className="scroll-mt-20 bg-cloud py-20 md:py-28">
      <div className="section-container">
        <ScrollFadeIn>
          <div className="text-center">
            <span className="eyebrow">Comparison</span>
            <h2 className="section-heading mt-5">全12商品 徹底比較表</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-ink-soft">
              価格・認証・定期縛りを一覧でチェック
            </p>
          </div>
        </ScrollFadeIn>

        <ScrollFadeIn>
          <div className="mt-12 overflow-x-auto rounded-3xl border border-cloud-deep bg-white shadow-soft">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead>
                <tr className="bg-ink text-white">
                  <th className="px-4 py-4 font-display text-xs font-bold">順位</th>
                  <th className="px-4 py-4 font-display text-xs font-bold">商品名</th>
                  <th className="px-4 py-4 font-display text-xs font-bold">カテゴリ</th>
                  <th className="px-4 py-4 font-display text-xs font-bold">通常価格</th>
                  <th className="px-4 py-4 font-display text-xs font-bold">初回割引</th>
                  <th className="px-4 py-4 font-display text-xs font-bold">認証</th>
                  <th className="px-4 py-4 font-display text-xs font-bold">定期縛り</th>
                  <th className="px-4 py-4 font-display text-xs font-bold">評価</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((p) => (
                  <tr
                    key={p.id}
                    className={`border-b border-cloud-deep transition-colors hover:bg-cloud ${
                      p.rank === 1 ? "bg-coral-soft/40" : ""
                    }`}
                  >
                    <td className="px-4 py-3">
                      <RankBadge rank={p.rank} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="shrink-0 overflow-hidden rounded-lg bg-cloud">
                          <ProductImage
                            src={p.image}
                            alt={p.productName}
                            className="h-10 w-10"
                          />
                        </div>
                        <div>
                          <a
                            href={buyLink(p).url}
                            target="_blank"
                            rel={buyLink(p).rel}
                            className="font-medium text-ink underline decoration-mint/40 underline-offset-2 hover:decoration-mint"
                          >
                            {p.productName}
                          </a>
                          <span className="block text-xs text-ink-soft">{p.brand}</span>
                        </div>
                      </div>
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
