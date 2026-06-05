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
                <div className="absolute -top-4 left-6">
                  <RankBadge rank={product.rank} size="lg" />
                </div>

                <div className="mt-6">
                  <span className="mb-1 inline-block rounded-full bg-sage/15 px-2.5 py-0.5 text-[11px] font-medium text-dark-green">
                    {product.certification}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-bold text-dark-green">
                    {product.productName}
                  </h3>
                  <p className="text-sm text-warm-gray">{product.brand}</p>
                </div>

                <div className="mt-3">
                  <StarRating rating={product.rating} />
                </div>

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

                <ul className="mt-4 flex-1 space-y-2">
                  {product.features.slice(0, 3).map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-sm text-charcoal">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                      {f}
                    </li>
                  ))}
                </ul>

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
