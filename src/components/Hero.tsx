import ScrollFadeIn from "./ScrollFadeIn";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream via-[#f5ede4] to-cream py-20 md:py-32">
      <div className="noise-overlay pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-terracotta/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-sage/10 blur-3xl" />

      <div className="section-container relative text-center">
        <ScrollFadeIn>
          <p className="mb-4 font-accent text-sm tracking-[0.3em] text-warm-gray uppercase">
            Supplement Ranking 2026
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn delay={100}>
          <h1 className="font-serif text-3xl font-bold leading-tight text-dark-green md:text-5xl lg:text-6xl">
            ダイエットサプリ
            <br className="md:hidden" />
            おすすめランキング
          </h1>
        </ScrollFadeIn>

        <ScrollFadeIn delay={200}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-warm-gray md:text-lg">
            管理栄養士監修のもと、人気のダイエットサプリ
            <strong className="text-charcoal">12商品</strong>を
            成分・価格・口コミから徹底比較。
            <br className="hidden md:block" />
            あなたにぴったりの一品が見つかります。
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn delay={300}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-warm-gray">
            <span className="rounded-full bg-sage/15 px-3 py-1 font-medium text-dark-green">
              機能性表示食品中心
            </span>
            <span className="rounded-full bg-terracotta/10 px-3 py-1 font-medium text-terracotta-deep">
              全12商品比較
            </span>
            <span className="rounded-full border border-stone-200 px-3 py-1">
              2026年6月更新
            </span>
          </div>
        </ScrollFadeIn>

        <ScrollFadeIn delay={400}>
          <a href="#ranking" className="cta-button mt-10 inline-block">
            ランキングを見る
          </a>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
