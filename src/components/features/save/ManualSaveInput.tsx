"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Platform } from "@/types";

const PLATFORMS: { value: Platform; label: string; icon: string }[] = [
  { value: "x", label: "X", icon: "𝕏" },
  { value: "instagram", label: "Instagram", icon: "📷" },
  { value: "threads", label: "Threads", icon: "𝕋" },
];

export function ManualSaveInput() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [platform, setPlatform] = useState<Platform>("x");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!text.trim()) {
      setError("投稿テキストを入力してください");
      return;
    }
    const params = new URLSearchParams();
    if (url.trim()) params.set("url", url.trim());
    params.set("text", text.trim());
    params.set("platform", platform);
    router.push(`/save?${params.toString()}`);
  };

  const detectPlatform = (urlStr: string) => {
    if (urlStr.includes("instagram.com")) setPlatform("instagram");
    else if (urlStr.includes("threads.net")) setPlatform("threads");
    else if (urlStr.includes("x.com") || urlStr.includes("twitter.com")) setPlatform("x");
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl bg-[#F8F7FF] p-4 text-center">
        <p className="mb-1 text-[13px] font-bold text-[#1E1B4B]">投稿を手動で保存</p>
        <p className="text-[11px] text-[#9CA3AF]">URLと本文を入力してください</p>
      </div>

      {/* プラットフォーム選択 */}
      <div>
        <p className="mb-2 text-[11px] font-bold text-[#6B7280]">プラットフォーム</p>
        <div className="flex gap-2">
          {PLATFORMS.map(({ value, label, icon }) => (
            <button
              key={value}
              onClick={() => setPlatform(value)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 py-2.5 text-[12px] font-bold transition-colors"
              style={
                platform === value
                  ? { borderColor: "#7C3AED", color: "#7C3AED", background: "#EDE9FE" }
                  : { borderColor: "#EDE9FE", color: "#6B7280", background: "white" }
              }
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* URL（任意） */}
      <div>
        <p className="mb-1.5 text-[11px] font-bold text-[#6B7280]">URL（任意）</p>
        <input
          type="url"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            detectPlatform(e.target.value);
          }}
          placeholder="https://x.com/..."
          className="w-full rounded-xl border border-[#EDE9FE] bg-white px-3 py-2.5 text-[12px] text-[#1E1B4B] outline-none focus:border-[#7C3AED]"
        />
      </div>

      {/* 投稿テキスト */}
      <div>
        <p className="mb-1.5 text-[11px] font-bold text-[#6B7280]">投稿テキスト <span className="text-[#EF4444]">*</span></p>
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setError(""); }}
          placeholder="保存したい投稿の本文をペーストしてください"
          rows={4}
          className="w-full resize-none rounded-xl border border-[#EDE9FE] bg-white px-3 py-2.5 text-[12px] text-[#1E1B4B] outline-none focus:border-[#7C3AED]"
        />
        {error && <p className="mt-1 text-[11px] text-[#EF4444]">{error}</p>}
      </div>

      <button
        onClick={handleSubmit}
        disabled={!text.trim()}
        className="flex h-12 w-full items-center justify-center gap-1.5 rounded-full text-[15px] font-black text-white shadow-[0_4px_16px_rgba(124,58,237,0.3)] disabled:opacity-40"
        style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
      >
        次へ →
      </button>
    </div>
  );
}
