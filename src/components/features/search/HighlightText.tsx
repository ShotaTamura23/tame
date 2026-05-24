type Props = { text: string; query: string; className?: string };

export function HighlightText({ text, query, className }: Props) {
  if (!query.trim()) return <span className={className}>{text}</span>;

  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-transparent font-black text-[#7C3AED]">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
}
