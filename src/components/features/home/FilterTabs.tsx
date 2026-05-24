"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const TABS = [
  { label: "すべて", value: "" },
  { label: "X", value: "x" },
  { label: "Instagram", value: "instagram" },
  { label: "Threads", value: "threads" },
  { label: "未読", value: "unread" },
];

export function FilterTabs({ currentFilter }: { currentFilter?: string }) {
  const searchParams = useSearchParams();
  const active = searchParams.get("filter") ?? currentFilter ?? "";

  return (
    <div className="flex gap-1.5 overflow-x-auto px-[18px] pb-3 [scrollbar-width:none]">
      {TABS.map(({ label, value }) => {
        const isActive = active === value;
        const href = value ? `/home?filter=${value}` : "/home";
        return (
          <Link
            key={value}
            href={href}
            className="flex min-h-[44px] flex-shrink-0 items-center"
          >
            <span
              className={cn(
                "flex h-7 items-center whitespace-nowrap rounded-full px-3 text-[12px] font-semibold",
                isActive ? "text-white" : "bg-[#EDE9FE] text-[#6B7280]"
              )}
              style={
                isActive
                  ? { background: "linear-gradient(135deg, #7C3AED, #EC4899)" }
                  : undefined
              }
            >
              {label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
