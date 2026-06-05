type Props = {
  rank: number;
  size?: "sm" | "lg";
};

const rankStyles: Record<number, string> = {
  1: "bg-gradient-to-br from-yellow-300 via-gold to-yellow-500 text-white shadow-lg shadow-gold/30 animate-shimmer",
  2: "bg-gradient-to-br from-gray-200 via-silver to-gray-400 text-white shadow-lg shadow-silver/30",
  3: "bg-gradient-to-br from-orange-300 via-bronze to-orange-500 text-white shadow-lg shadow-bronze/30",
};

export default function RankBadge({ rank, size = "sm" }: Props) {
  const base = rankStyles[rank] ?? "bg-warm-gray text-white";
  const sizeClass =
    size === "lg"
      ? "w-14 h-14 text-xl"
      : "w-9 h-9 text-sm";

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-accent font-bold ${base} ${sizeClass}`}
      aria-label={`第${rank}位`}
    >
      {rank}
    </span>
  );
}
