import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { OnboardingSlides } from "@/components/features/onboarding/OnboardingSlides";
import { PostCard } from "@/components/features/home/PostCard";
import { FilterTabs } from "@/components/features/home/FilterTabs";
import { EmptyState } from "@/components/features/home/EmptyState";
import { BottomNav } from "@/components/ui/BottomNav";

type Props = { searchParams: Promise<{ filter?: string }> };

export default async function HomePage({ searchParams }: Props) {
  const { filter } = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/");

  const base = supabase
    .from("saved_posts")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(50);

  const finalQuery =
    filter === "x"
      ? base.eq("platform", "x")
      : filter === "instagram"
        ? base.eq("platform", "instagram")
        : filter === "threads"
          ? base.eq("platform", "threads")
          : filter === "unread"
            ? base.eq("status", "unread")
            : base;

  const [{ data: posts }, { count: unreadCount }] = await Promise.all([
    finalQuery,
    supabase
      .from("saved_posts")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "unread"),
  ]);

  return (
    <div className="flex h-svh flex-col bg-[#F8F7FF]">
      <OnboardingSlides />
      {/* ヘッダー */}
      <header className="flex-shrink-0 bg-white">
        <div className="flex items-center justify-between px-[18px] pt-3 pb-2">
          <span
            className="font-nunito text-[24px] font-black tracking-[-0.5px]"
            style={{
              background: "linear-gradient(135deg, #7C3AED, #EC4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Tame
          </span>
          <Link
            href="/save"
            aria-label="投稿を保存"
            className="flex h-11 w-11 items-center justify-center rounded-full shadow-[0_2px_8px_rgba(124,58,237,0.3)]"
            style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </Link>
        </div>

        <div className="px-[18px] pb-2">
          <span className="inline-flex items-center rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-[11px] font-bold text-[#DC2626]">
            未読 {unreadCount ?? 0}件
          </span>
        </div>

        <Link
          href="/search"
          className="mx-[18px] mb-3 flex h-11 items-center gap-2 rounded-xl bg-[#F8F7FF] px-3 text-[12px] text-[#9CA3AF]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" strokeLinecap="round" />
          </svg>
          保存した投稿を検索
        </Link>

        <Suspense>
          <FilterTabs currentFilter={filter} />
        </Suspense>
      </header>

      {/* 投稿リスト */}
      <main className="flex-1 overflow-y-auto px-3.5 py-2.5 [scrollbar-width:none]">
        {!posts || posts.length === 0 ? (
          <EmptyState filter={filter} />
        ) : (
          <div className="flex flex-col gap-2">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
