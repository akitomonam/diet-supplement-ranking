import ScrollFadeIn from "./ScrollFadeIn";

const guides = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    title: "認証をチェック",
    description: "「機能性表示食品」や「トクホ」など、国に届出・許可された商品は科学的根拠があり安心です。",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: "成分を理解する",
    description: "「糖の吸収を抑える」「脂肪を燃焼させる」など、成分の作用メカニズムを理解して自分に合ったタイプを選びましょう。",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "コスパで比較",
    description: "1日あたりの費用で比較するのがポイント。初回割引に惑わされず、継続時の価格も確認しましょう。",
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
    title: "定期縛りを確認",
    description: "「初回○○円」でも最低3回継続必須の場合も。回数縛りなし・いつでも解約可能な商品が安心です。",
  },
];

export default function SelectionGuide() {
  return (
    <section id="guide" className="scroll-mt-20 bg-cloud py-20 md:py-28">
      <div className="section-container">
        <ScrollFadeIn>
          <div className="text-center">
            <span className="eyebrow">How to choose</span>
            <h2 className="section-heading mt-5">
              失敗しないサプリの選び方
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-ink-soft">
              購入前にチェックすべき4つのポイント
            </p>
          </div>
        </ScrollFadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((g, i) => {
            const accent = i % 2 === 0;
            return (
              <ScrollFadeIn key={i} delay={i * 100}>
                <div className="card group h-full p-7 text-center">
                  <div
                    className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                      accent
                        ? "bg-coral-soft text-coral-deep"
                        : "bg-mint-soft text-mint-deep"
                    }`}
                  >
                    {g.icon}
                  </div>
                  <div className="mb-2 font-display text-xs font-bold tracking-widest text-ink-soft/60">
                    0{i + 1}
                  </div>
                  <h3 className="mb-2 font-display text-lg font-bold text-ink">
                    {g.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {g.description}
                  </p>
                </div>
              </ScrollFadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
