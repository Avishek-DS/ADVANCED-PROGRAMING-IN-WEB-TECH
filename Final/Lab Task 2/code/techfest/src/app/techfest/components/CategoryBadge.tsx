const badgeColors: Record<string, string> = {
  Coding: "bg-purple-100 text-purple-800",
  Workshop: "bg-teal-100 text-teal-800",
  Showcase: "bg-orange-100 text-orange-800",
};

export default function CategoryBadge({ category }: { category: string }) {
  return (
    <span className={["inline-flex rounded-full px-3 py-1 text-xs font-semibold", badgeColors[category]].join(" ")}>
      {category}
    </span>
  );
}
