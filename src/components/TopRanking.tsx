import type { Product } from "@/types/product";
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

const rankTheme: Record<
  number,
  { ring: string; num: string; pill: string; label: string }
> = {
  1: {
    ring: "ring-2 ring-gold/50",
    num: "text-gold",
    pill: "bg-gold/15 text-gold",
    label: "BEST CHOICE",
  },
  2: {
    ring: "ring-1 ring-silver/40",
    num: "text-silver",
    pill: "bg-silver/15 text-ink-soft",
    label: "2nd",
  },
  3: {
    ring: "ring-1 ring-bronze/40",
    num: "text-bronze",
    pill: "bg-bronze/15 text-bronze",
    label: "3rd",
  },
};

export default function TopRanking({ products }: Props) {
  const top3 = products
    .filter((p) => p.rank <= 3)
    .sort((a, b) => a.rank - b.rank);

  // Display order: 2nd, 1st, 3rd — so #1 sits elevated in the center.
  const displayOrder = [top3[1], top3[0], top3[2]].filter(Boolean);

  return (
    <section id="ranking" className="scroll-mt-20 py-20 md:py-28">
      <div className="section-container">
        <ScrollFadeIn>
          <div className="text-center">
            <span className="eyebrow">Ranking 2026</span>
            <h2 className="section-heading mt-5">
              総合おすすめ TOP3
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-ink-soft">
              成分・価格・口コミを総合評価して厳選しました
            </p>
          </div>
        </ScrollFadeIn>

        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
          {displayOrder.map((product, i) => {
            const theme = rankTheme[product.rank];
            const isFirst = product.rank === 1;
            const link = buyLink(product);
            return (
              <ScrollFadeIn key={product.id} delay={i * 150}>
                <div
                  className={`card relative flex h-full flex-col p-7 ${theme.ring} ${
                    isFirst ? "lg:-mt-6 lg:pb-9 shadow-glass" : ""
                  }`}
                >
                  {/* Big rank number watermark */}
                  <span
                    className={`pointer-events-none absolute right-5 top-3 font-display text-7xl font-extrabold leading-none opacity-15 ${theme.num}`}
                  >
                    {product.rank}
                  </span>

                  <div className="relative">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 font-display text-[11px] font-bold tracking-widest ${theme.pill}`}
                    >
                      {theme.label}
                    </span>
                    {isFirst && (
                      <span className="ml-2 pill-coral">人気No.1</span>
                    )}
                  </div>

                  <div className="relative mt-5 overflow-hidden rounded-2xl bg-cloud">
                    <ProductImage
                      src={product.image}
                      alt={product.productName}
                      className="h-44 w-full"
                    />
                  </div>

                  <div className="relative mt-5">
                    <span className="pill-mint">{product.certification}</span>
                    <h3 className="mt-3 font-display text-xl font-bold text-ink">
                      {product.productName}
                    </h3>
                    <p className="mt-0.5 text-sm text-ink-soft">{product.brand}</p>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <StarRating rating={product.rating} />
                  </div>

                  <div className="mt-5 rounded-2xl bg-cloud p-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-ink-soft">通常価格</span>
                      <span className="font-display text-lg font-bold text-ink">
                        {formatPrice(product.price.regularPrice)}
                        <span className="ml-1 text-xs font-normal text-ink-soft">
                          {product.price.regularPriceNote}
                        </span>
                      </span>
                    </div>
                    {product.price.firstOrderDiscount && (
                      <div className="mt-2 flex items-baseline justify-between">
                        <span className="text-xs font-semibold text-coral">
                          初回割引
                        </span>
                        <span className="font-display text-base font-bold text-coral">
                          {product.price.firstOrderDiscount}
                        </span>
                      </div>
                    )}
                  </div>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {product.features.slice(0, 3).map((f, fi) => (
                      <li
                        key={fi}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={link.url}
                    target="_blank"
                    rel={link.rel}
                    className={`mt-7 w-full ${isFirst ? "cta-button" : "cta-ghost"}`}
                  >
                    {link.label}
                  </a>
                </div>
              </ScrollFadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
