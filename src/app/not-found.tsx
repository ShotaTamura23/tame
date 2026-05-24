import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-[#F8F7FF] px-6 text-center">
      <div className="relative text-[72px] leading-none">
        🔖
        <span className="absolute -top-1 left-1 text-[16px]" style={{ color: "#A78BFA" }}>✦</span>
        <span className="absolute -top-0.5 right-0 text-[20px]" style={{ color: "#F9A8D4" }}>★</span>
      </div>
      <h1 className="text-[18px] font-black text-[#1E1B4B]">ページが見つかりません</h1>
      <p className="text-[12px] text-[#6B7280]">削除されたか、URLが間違っています</p>
      <Link
        href="/home"
        className="mt-2 flex h-10 items-center rounded-full px-6 text-[13px] font-bold text-white"
        style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
      >
        ホームへ戻る
      </Link>
    </div>
  );
}
