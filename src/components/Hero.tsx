import ScrollFadeIn from "./ScrollFadeIn";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Soft pastel glow blobs */}
      <div className="blob pointer-events-none absolute -right-24 -top-24 h-96 w-96 bg-coral/25" />
      <div className="blob pointer-events-none absolute -left-20 top-40 h-80 w-80 bg-mint/20" />
      <div className="blob pointer-events-none absolute right-1/3 bottom-0 h-72 w-72 bg-lilac" />

      <div className="section-container relative grid items-center gap-12 lg:grid-cols-2">
        {/* Left: copy */}
        <div>
          <ScrollFadeIn>
            <span className="eyebrow">Supplement Ranking 2026</span>
          </ScrollFadeIn>

          <ScrollFadeIn delay={100}>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.15] tracking-tight text-ink md:text-6xl">
              ダイエットサプリ
              <br />
              <span className="bg-gradient-to-r from-coral to-coral-deep bg-clip-text text-transparent">
                おすすめランキング
              </span>
            </h1>
          </ScrollFadeIn>

          <ScrollFadeIn delay={200}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
              20〜30代女性のために、
              <strong className="font-bold text-ink">機能性表示食品</strong>
              を中心に人気
              <strong className="font-bold text-ink">12商品</strong>
              を成分・価格・口コミから徹底比較。あなたにぴったりの一品が見つかります。
            </p>
          </ScrollFadeIn>

          <ScrollFadeIn delay={300}>
            <div className="mt-8 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="pill-mint">機能性表示食品中心</span>
              <span className="pill-coral">全12商品を比較</span>
              <span className="inline-flex items-center rounded-full border border-cloud-deep px-3 py-1 font-semibold text-ink-soft">
                2026.06.06 最新更新
              </span>
            </div>
          </ScrollFadeIn>

          <ScrollFadeIn delay={400}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#ranking" className="cta-button">
                ランキングを見る
              </a>
              <a href="#guide" className="cta-ghost">
                選び方ガイド
              </a>
            </div>
          </ScrollFadeIn>
        </div>

        {/* Right: floating glass product visual */}
        <ScrollFadeIn delay={250}>
          <div className="relative mx-auto max-w-md">
            <div className="absolute inset-0 -z-10 bg-coral-glow" />
            <div className="glass animate-float p-8">
              <div className="flex items-center justify-between">
                <span className="pill-coral">No.1 人気</span>
                <span className="font-display text-sm font-bold text-ink-soft">
                  編集部スコア
                </span>
              </div>

              <div className="mt-6 flex items-end justify-center rounded-2xl bg-gradient-to-br from-coral-soft via-white to-mint-soft py-12">
                <div className="text-center">
                  <p className="font-display text-7xl font-extrabold leading-none text-ink">
                    4.8
                  </p>
                  <p className="mt-1 font-display text-xs font-bold tracking-widest text-coral">
                    ★★★★★
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  { label: "認証区分", value: "機能性表示食品" },
                  { label: "1日あたり", value: "約 47円〜" },
                  { label: "定期縛り", value: "なし" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between border-b border-cloud-deep pb-2.5 last:border-0 last:pb-0"
                  >
                    <span className="text-sm text-ink-soft">{row.label}</span>
                    <span className="font-display text-sm font-bold text-ink">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
