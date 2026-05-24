"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const NAV_ITEMS = [
  { href: "/home", label: "ホーム" },
  { href: "/search", label: "検索" },
  { href: "/settings", label: "設定" },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex flex-shrink-0 flex-col border-t border-[#EDE9FE] bg-white"
    >
      <div className="flex h-[54px] items-center justify-around">
      {NAV_ITEMS.map(({ href, label }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex min-h-[44px] flex-col items-center justify-center gap-0.5 px-6 text-[9px] font-semibold",
              active ? "text-[#7C3AED]" : "text-[#9CA3AF]"
            )}
          >
            <NavIcon name={label} active={active} />
            {label}
          </Link>
        );
      })}
      </div>
      <div style={{ height: "env(safe-area-inset-bottom)" }} />
    </nav>
  );
}

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const c = active ? "#7C3AED" : "#9CA3AF";
  if (name === "ホーム")
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill={active ? c : "none"} stroke={c} strokeWidth="2">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (name === "検索")
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill={active ? c : "none"} stroke={active ? "none" : c} strokeWidth="2">
      <path d="M12 2a5 5 0 110 10A5 5 0 0112 2zm0 12c5.33 0 8 2.67 8 4v2H4v-2c0-1.33 2.67-4 8-4z" />
    </svg>
  );
}
