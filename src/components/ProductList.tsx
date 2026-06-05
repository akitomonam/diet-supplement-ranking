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
