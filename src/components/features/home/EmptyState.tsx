import Link from "next/link";

export function EmptyState({ filter }: { filter?: string }) {
  const isFiltered = !!filter && filter !== "";
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="relative text-[72px] leading-none">
        📦
        <span className="absolute -top-1 left-1 text-[16px]" style={{ color: "#A78BFA" }}>✦</span>
        <span className="absolute -top-0.5 right-0 text-[20px]" style={{ color: "#F9A8D4" }}>★</span>
        <span className="absolute -bottom-1 left-0 text-[12px]" style={{ color: "#FDE68A" }}>◆</span>
        <span className="absolute bottom-0 right-1 text-[10px]" style={{ color: "#6EE7B7" }}>●</span>
      </div>
      <p className="text-[16px] font-bold leading-snug text-[#1E1B4B]">
        {isFiltered ? "該当する投稿がありません" : "まだ保存した投稿がありません"}
      </p>
      <p className="text-[11px] leading-relaxed text-[#6B7280]">
        {isFiltered
          ? "フィルターを変更してみてください"
          : "SNSの投稿をシェアボタンからTameに保存してみましょう"}
      </p>
      {!isFiltered && (
        <Link
          href="/save"
          className="mt-1 flex h-10 items-center gap-1.5 rounded-full border-2 border-[#7C3AED] px-5 text-[13px] font-bold text-[#7C3AED]"
        >
          ＋ 最初の投稿を保存
        </Link>
      )}
    </div>
  );
}
