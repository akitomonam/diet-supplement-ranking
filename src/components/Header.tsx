"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#guide", label: "選び方" },
  { href: "#ranking", label: "ランキング" },
  { href: "#compare", label: "比較表" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-cloud-deep bg-white/80 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="section-container flex h-16 items-center justify-between md:h-18">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-coral text-sm font-extrabold text-white shadow-float">
            D
          </span>
          <span className="font-display text-base font-extrabold tracking-tight text-ink">
            Diet Supple<span className="text-coral">.</span>Ranking
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-sm font-semibold text-ink-soft transition-colors hover:text-coral"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#ranking" className="cta-button !px-6 !py-2.5 !text-xs">
          今すぐ見る
        </a>
      </div>
    </header>
  );
}
