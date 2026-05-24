"use client";

import { useState, useTransition } from "react";
import { updatePostTags } from "@/app/actions";

export function TagEditor({ id, initialTags }: { id: string; initialTags: string[] }) {
  const [tags, setTags] = useState<string[]>(initialTags);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();

  const persist = (newTags: string[]) => {
    setTags(newTags);
    startTransition(() => updatePostTags(id, newTags));
  };

  const remove = (tag: string) => persist(tags.filter((t) => t !== tag));

  const add = () => {
    const t = input.trim().slice(0, 20);
    if (t && tags.length < 5 && !tags.includes(t)) {
      persist([...tags, t]);
    }
    setInput("");
  };

  return (
    <div>
      <p className="mb-2 text-[11px] font-bold text-[#7C3AED]">AIタグ</p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => remove(tag)}
            disabled={isPending}
            className="flex items-center gap-1 rounded-full bg-[#EDE9FE] px-2.5 py-[3px] text-[11px] font-bold text-[#7C3AED] disabled:opacity-60"
          >
            {tag}
            <span className="text-[9px] opacity-50">✕</span>
          </button>
        ))}

        {tags.length < 5 && (
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); add(); }
            }}
            onBlur={add}
            placeholder="＋ タグ追加"
            className="h-[26px] min-w-[80px] rounded-full border border-[#EDE9FE] bg-[#F8F7FF] px-2.5 text-[11px] font-bold text-[#6B7280] outline-none focus:border-[#7C3AED]"
          />
        )}
      </div>
      <p className="mt-1.5 text-[10px] text-[#9CA3AF]">タグをタップで削除 · Enterで追加（最大5個）</p>
    </div>
  );
}
