const disclaimers = [
  "効果には個人差があります。",
  "本サイトの情報は個人の感想であり、効果・効能を保証するものではありません。",
  "価格は調査時点（2026年6月）のものです。最新情報は各公式サイトをご確認ください。",
  "医薬品は用法・用量を守り、正しくお使いください。",
  "当サイトは楽天アフィリエイト等のアフィリエイトプログラムを利用しており、商品リンク経由のご購入で運営者が収益を得る場合があります。",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink py-16 text-white">
      <div className="blob pointer-events-none absolute -left-20 -top-20 h-72 w-72 bg-coral/20" />
      <div className="blob pointer-events-none absolute -right-16 bottom-0 h-64 w-64 bg-mint/15" />

      <div className="section-container relative">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-coral text-sm font-extrabold text-white">
                D
              </span>
              <span className="font-display text-base font-extrabold tracking-tight">
                Diet Supple<span className="text-coral">.</span>Ranking 2026
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
              20〜30代女性のためのダイエットサプリ比較メディア。機能性表示食品を中心に、信頼できる情報をお届けします。
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                機能性表示食品
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                12商品比較
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="mb-3 font-display text-sm font-bold text-white">
              免責事項
            </h3>
            <ul className="space-y-2 text-xs leading-relaxed text-white/55">
              {disclaimers.map((d, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-coral">※</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
          <p>運営者情報 ｜ お問い合わせ ｜ プライバシーポリシー</p>
          <p className="font-display">
            &copy; 2026 Diet Supplement Ranking. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
