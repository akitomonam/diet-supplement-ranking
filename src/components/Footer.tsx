export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-cream py-12">
      <div className="section-container">
        <div className="mb-8 rounded-xl border border-stone-200 bg-warm-white p-6">
          <h3 className="mb-3 font-serif text-sm font-bold text-dark-green">
            免責事項
          </h3>
          <ul className="space-y-1.5 text-xs leading-relaxed text-warm-gray">
            <li>※ 効果には個人差があります。</li>
            <li>※ 本サイトの情報は個人の感想であり、効果・効能を保証するものではありません。</li>
            <li>※ 価格は調査時点（2026年6月）のものです。最新情報は各公式サイトをご確認ください。</li>
            <li>※ 医薬品は用法・用量を守り、正しくお使いください。</li>
            <li>※ 本サイトはアフィリエイトプログラムに参加している場合があります。</li>
          </ul>
        </div>

        <div className="text-center text-xs text-warm-gray">
          <p className="font-serif text-sm font-bold text-dark-green">
            ダイエットサプリおすすめランキング
          </p>
          <p className="mt-2">運営者情報 ｜ お問い合わせ</p>
          <p className="mt-4 font-accent">
            &copy; 2026 Diet Supplement Ranking. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
