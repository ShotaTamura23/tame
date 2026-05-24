"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export function SearchInput({ defaultValue = "" }: { defaultValue?: string }) {
  const [value, setValue] = useState(defaultValue);
  const router = useRouter();
  const [, startTransition] = useTransition();

  const submit = (q: string) => {
    startTransition(() => {
      router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
    });
  };

  return (
    <div
      className="flex h-[38px] items-center gap-2 rounded-xl border px-3 text-[12px]"
      style={{
        borderColor: value ? "#7C3AED" : "#EDE9FE",
        background: "#F8F7FF",
        color: value ? "#1E1B4B" : "#9CA3AF",
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke={value ? "#7C3AED" : "#9CA3AF"}
        strokeWidth="2"
        className="flex-shrink-0"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" strokeLinecap="round" />
      </svg>

      <input
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit(value)}
        placeholder="キーワードで検索"
        className="flex-1 bg-transparent outline-none"
      />

      {value && (
        <button
          onClick={() => { setValue(""); submit(""); }}
          className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#9CA3AF] text-[10px] text-white flex-shrink-0"
        >
          ✕
        </button>
      )}
    </div>
  );
}
