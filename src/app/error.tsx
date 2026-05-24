"use client";

export default function GlobalError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F8F7FF] px-6">
      <p className="text-4xl">😢</p>
      <h1 className="text-[18px] font-black text-[#1E1B4B]">エラーが発生しました</h1>
      <button
        onClick={reset}
        className="rounded-full px-6 py-3 text-[14px] font-bold text-white"
        style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
      >
        再試行する
      </button>
    </div>
  );
}
