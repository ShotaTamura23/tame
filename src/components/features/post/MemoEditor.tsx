"use client";

import { useState, useTransition } from "react";
import { updatePostMemo } from "@/app/actions";

export function MemoEditor({ id, initialMemo }: { id: string; initialMemo: string | null }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(initialMemo ?? "");
  const [isPending, startTransition] = useTransition();

  const save = () => {
    startTransition(async () => {
      await updatePostMemo(id, value);
      setEditing(false);
    });
  };

  const cancel = () => {
    setValue(initialMemo ?? "");
    setEditing(false);
  };

  return (
    <div className="mb-3.5 rounded-2xl border-l-[3px] border-[#A78BFA] bg-white p-3">
      <div className="mb-1.5 flex items-center justify-between">
        <p className="text-[10px] font-bold text-[#7C3AED]">保存時のメモ</p>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#F8F7FF]"
            aria-label="メモを編集"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        )}
      </div>

      {editing ? (
        <>
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={3}
            autoFocus
            placeholder="なぜ保存したか一言メモ"
            className="w-full resize-none rounded-xl border border-[#EDE9FE] bg-[#F8F7FF] px-3 py-2 text-[12px] text-[#1E1B4B] outline-none focus:border-[#7C3AED]"
          />
          <div className="mt-2 flex gap-2">
            <button
              onClick={save}
              disabled={isPending}
              className="flex h-8 flex-1 items-center justify-center rounded-full text-[12px] font-bold text-white disabled:opacity-60"
              style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
            >
              {isPending ? "保存中…" : "保存"}
            </button>
            <button
              onClick={cancel}
              disabled={isPending}
              className="flex h-8 flex-1 items-center justify-center rounded-full bg-[#F3F4F6] text-[12px] font-semibold text-[#6B7280]"
            >
              キャンセル
            </button>
          </div>
        </>
      ) : (
        <button
          onClick={() => setEditing(true)}
          className="w-full text-left text-[12px] text-[#1E1B4B]"
        >
          {value || <span className="text-[#9CA3AF]">タップして追加</span>}
        </button>
      )}
    </div>
  );
}
