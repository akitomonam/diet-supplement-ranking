type Props = {
  src?: string;
  alt: string;
  className?: string;
};

/**
 * 商品画像。楽天商品検索APIで取得した画像URL（`product.image`）があれば表示し、
 * 無い場合はブランドイニシャル入りのソフトなプレースホルダーにフォールバックする。
 *
 * 静的エクスポート（output: "export"）かつ images.unoptimized のため、
 * 外部ドメイン画像は素の <img> で表示する。
 */
export default function ProductImage({ src, alt, className = "" }: Props) {
  if (!src) {
    const initial = alt.trim().charAt(0) || "?";
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-coral-soft via-white to-mint-soft ${className}`}
        aria-label={alt}
        role="img"
      >
        <span className="font-display text-2xl font-extrabold text-ink/20">
          {initial}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`bg-white object-contain ${className}`}
    />
  );
}
