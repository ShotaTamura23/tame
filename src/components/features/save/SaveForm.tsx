"use client";

import { useState, useEffect, useTransition } from "react";
import { savePost } from "@/app/actions";
import type { Platform } from "@/types";

type Props = {
  text: string;
  url: string | null;
  platform: Platform;
};

export function SaveForm({ text, url, platform }: Props) {
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [memo, setMemo] = useState("");
  const [loadingTags, setLoadingTags] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!text.trim()) return;
    setLoadingTags(true);
    fetch("/api/generate-tags", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    })
      .then((r) => r.json() as Promise<{ tags: string[] }>)
      .then(({ tags: generated }) => setTags(generated))
      .catch(() => {})
      .finally(() => setLoadingTags(false));
  }, [text]);

  const addTag = () => {
    const t = tagInput.trim();
    if (t && tags.length < 5 && !tags.includes(t)) {
      setTags([...tags, t]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => setTags(tags.filter((t) => t !== tag));

  const handleSave = () => {
    setSaveError(null);
    startTransition(async () => {
      try {
        await savePost({ platform, url, text, memo: memo || null, tags });
      } catch {
        setSaveError("保存に失敗しました。もう一度お試しください。");
      }
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* AIタグ */}
      <div>
        <p className="mb-2 text-[11px] font-bold text-[#7C3AED]">
          AIタグ（自動生成）
        </p>
        <div className="flex flex-wrap gap-1.5">
          {loadingTags ? (
            <span className="text-[11px] text-[#9CA3AF]">生成中…</span>
          ) : (
            tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => removeTag(tag)}
                className="flex items-center gap-1 rounded-full bg-[#EDE9FE] px-3 py-1 text-[12px] font-bold text-[#7C3AED]"
              >
                {tag}
                <span className="text-[10px] opacity-60">✕</span>
              </button>
            ))
          )}
          {!loadingTags && tags.length < 5 && (
            <div className="flex items-center gap-1">
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTag()}
                placeholder="＋"
                className="h-7 w-16 rounded-full border border-[#EDE9FE] bg-[#EDE9FE] px-2 text-[12px] font-bold text-[#6B7280] outline-none focus:border-[#7C3AED]"
              />
            </div>
          )}
        </div>
      </div>

      {/* メモ */}
      <div>
        <p className="mb-1.5 text-[11px] font-bold text-[#9CA3AF]">
          メモ（任意）
        </p>
        <textarea
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="なぜ保存したか一言メモ（任意）"
          rows={2}
          className="w-full resize-none rounded-xl border border-[#EDE9FE] bg-[#F8F7FF] px-3 py-2.5 text-[12px] text-[#1E1B4B] outline-none focus:border-[#7C3AED]"
        />
      </div>

      {/* 保存ボタン */}
      <button
        type="button"
        onClick={handleSave}
        disabled={isPending || !text.trim()}
        className="flex h-12 w-full items-center justify-center gap-1.5 rounded-full text-[15px] font-black text-white shadow-[0_4px_16px_rgba(124,58,237,0.3)] disabled:opacity-60"
        style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
      >
        {isPending ? "保存中…" : "🔖 保存する"}
      </button>
      {saveError && (
        <p className="text-center text-[12px] font-semibold text-[#DC2626]">{saveError}</p>
      )}
    </div>
  );
}
