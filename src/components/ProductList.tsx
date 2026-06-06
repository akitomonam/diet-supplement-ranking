import type { Product } from "@/types/product";
import ProductDetail from "./ProductDetail";
import ScrollFadeIn from "./ScrollFadeIn";

type Props = {
  products: Product[];
};

export default function ProductList({ products }: Props) {
  const sorted = [...products].sort((a, b) => a.rank - b.rank);

  return (
    <section id="reviews" className="scroll-mt-20 bg-cloud py-20 md:py-28">
      <div className="section-container">
        <ScrollFadeIn>
          <div className="text-center">
            <span className="eyebrow">Full Reviews</span>
            <h2 className="section-heading mt-5">全商品 詳細レビュー</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-ink-soft">
              1位〜12位まで、各商品の特徴を徹底解説
            </p>
          </div>
        </ScrollFadeIn>

        <div className="mt-14 space-y-8">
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
