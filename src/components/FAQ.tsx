"use client";

import { useState } from "react";
import ScrollFadeIn from "./ScrollFadeIn";

const faqData = [
  {
    q: "ダイエットサプリは本当に効果がありますか？",
    a: "機能性表示食品やトクホは、科学的根拠に基づいて効果が報告されています。ただし、サプリだけで痩せるわけではなく、バランスの良い食事と適度な運動を組み合わせることが大切です。効果には個人差があります。",
  },
  {
    q: "副作用はありますか？",
    a: "一般的なサプリメントは食品に分類されるため、用法・用量を守れば大きな副作用は報告されていません。ただし、体質によってはお腹がゆるくなることがあります。医薬品（防風通聖散など）は用法・用量を厳守してください。持病のある方や妊娠中の方は、医師に相談の上で使用してください。",
  },
  {
    q: "どのタイミングで飲むのが効果的ですか？",
    a: "商品によって異なります。「糖・脂肪の吸収を抑える」タイプは食事の直前〜食事中に。燃焼系は活動前（朝や運動前）に飲むのが推奨されています。各商品の用法をご確認ください。",
  },
  {
    q: "効果が出るまでどのくらいかかりますか？",
    a: "一般的に3ヶ月程度の継続が推奨されています。即効性を期待するものではなく、生活習慣の改善と合わせて継続的に取り組むことが重要です。",
  },
  {
    q: "定期購入は解約できますか？",
    a: "本ランキングで紹介している商品の多くは「回数縛りなし」で、いつでも解約可能です。ただし、解約手続きの方法や期限は商品によって異なりますので、購入前に必ず公式サイトで確認してください。",
  },
  {
    q: "機能性表示食品とトクホの違いは何ですか？",
    a: "トクホ（特定保健用食品）は国の審査・許可を受けた商品です。機能性表示食品は企業の責任で科学的根拠を届け出たもので、国の審査はありません。どちらも一定の科学的根拠がありますが、トクホのほうが審査基準は厳しいとされています。",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="scroll-mt-20 py-20 md:py-28">
      <div className="section-container max-w-3xl">
        <ScrollFadeIn>
          <div className="text-center">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-heading mt-5">よくあるご質問</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-ink-soft">
              ダイエットサプリに関するよくある疑問にお答えします
            </p>
          </div>
        </ScrollFadeIn>

        <div className="mt-12 space-y-3">
          {faqData.map((item, i) => (
            <ScrollFadeIn key={i} delay={i * 80}>
              <div className="card">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={openIndex === i}
                >
                  <span className="font-serif text-sm font-bold text-dark-green md:text-base">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 text-warm-gray transition-transform duration-300 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === i ? "max-h-96 pb-5" : "max-h-0"
                  }`}
                >
                  <p className="px-5 text-sm leading-relaxed text-warm-gray">
                    {item.a}
                  </p>
                </div>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
