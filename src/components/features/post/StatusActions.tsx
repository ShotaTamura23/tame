"use client";

import { useState, useTransition } from "react";
import { updatePostStatus } from "@/app/actions";
import type { PostStatus } from "@/types";

export function StatusActions({ id }: { id: string; currentStatus: PostStatus }) {
  const [isPending, startTransition] = useTransition();

  const act = (status: PostStatus) =>
    startTransition(() => updatePostStatus(id, status));

  return (
    <div className="flex gap-2 border-t border-[#EDE9FE] bg-white px-4 py-3 flex-shrink-0">
      <button
        onClick={() => act("read")}
        disabled={isPending}
        className="flex flex-1 h-[42px] items-center justify-center gap-1 rounded-full bg-[#EDE9FE] text-[12px] font-bold text-[#7C3AED] disabled:opacity-60"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        読んだ
      </button>
      <button
        onClick={() => act("later")}
        disabled={isPending}
        className="flex flex-1 h-[42px] items-center justify-center gap-1 rounded-full bg-[#FEF3C7] text-[12px] font-bold text-[#B45309] disabled:opacity-60"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" strokeLinecap="round" />
        </svg>
        後で読む
      </button>
      <DeleteButton id={id} />
    </div>
  );
}

function DeleteButton({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const { deletePost } = await import("@/app/actions");
      await deletePost(id);
    });
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex flex-1 h-[42px] items-center justify-center gap-1 rounded-full bg-[#FEE2E2] text-[12px] font-bold text-[#DC2626]"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" />
        </svg>
        削除
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B4B]/45 px-5">
          <div className="w-full max-w-xs rounded-[22px] bg-white p-6 shadow-[0_16px_48px_rgba(30,27,75,0.25)]">
            <div className="mx-auto mb-3.5 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#FEE2E2]">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" />
              </svg>
            </div>
            <h2 className="mb-1.5 text-center text-[16px] font-black text-[#1E1B4B]">この投稿を削除しますか？</h2>
            <p className="mb-4 text-center text-[12px] text-[#6B7280]">削除すると元に戻せません</p>
            <button
              onClick={handleDelete}
              disabled={isPending}
              className="mb-2.5 flex h-[46px] w-full items-center justify-center gap-1.5 rounded-full bg-[#EF4444] text-[15px] font-black text-white shadow-[0_4px_14px_rgba(239,68,68,0.3)] disabled:opacity-60"
            >
              削除する
            </button>
            <button onClick={() => setOpen(false)} className="w-full text-center text-[13px] font-semibold text-[#9CA3AF]">
              キャンセル
            </button>
          </div>
        </div>
      )}
    </>
  );
}
