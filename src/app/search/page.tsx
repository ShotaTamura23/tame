import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { SearchInput } from "@/components/features/search/SearchInput";
import { HighlightText } from "@/components/features/search/HighlightText";
import { PostCard } from "@/components/features/home/PostCard";
import { Tag } from "@/components/ui/Tag";
import { BottomNav } from "@/components/ui/BottomNav";
import { formatRelativeTime } from "@/lib/utils/time";
import Link from "next/link";
import type { SavedPost } from "@/types";

function SearchResultIcon({ platform }: { platform: SavedPost["platform"] }) {
  if (platform === "instagram")
    return (
      <div
        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[18px]"
        style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}
      >
        📷
      </div>
    );
  return (
    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-black text-[16px] font-black text-white">
      {platform === "threads" ? "𝕋" : "𝕏"}
    </div>
  );
}

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/");

  // 検索結果（テキスト/メモ一致 + タグ完全一致）
  const [{ data: textResults }, { data: tagResults }] = q
    ? await Promise.all([
        supabase
          .from("saved_posts")
          .select("*")
          .eq("user_id", user.id)
          .or(`text.ilike.%${q}%,memo.ilike.%${q}%`)
          .order("created_at", { ascending: false })
          .limit(30),
        supabase
          .from("saved_posts")
          .select("*")
          .eq("user_id", user.id)
          .contains("tags", [q])
          .order("created_at", { ascending: false })
          .limit(10),
      ])
    : [{ data: null }, { data: null }];

  // 重複除去してマージ
  const seen = new Set<string>();
  const results = [...(textResults ?? []), ...(tagResults ?? [])].filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });

  // 検索前: 最近のタグ + 最近の投稿3件
  const { data: recentPosts } = q
    ? { data: null }
    : await supabase
        .from("saved_posts")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(3);

  // タグ一覧を抽出
  const allTags = Array.from(
    new Set((recentPosts ?? []).flatMap((p) => p.tags))
  ).slice(0, 8);

  return (
    <div className="flex h-svh flex-col bg-[#F8F7FF]">
      <header className="flex-shrink-0 border-b border-[#EDE9FE] bg-white px-4 py-3">
        <h1 className="mb-2.5 text-[20px] font-black text-[#1E1B4B]">検索</h1>
        <SearchInput defaultValue={q ?? ""} />
      </header>

      <main className="flex-1 overflow-y-auto p-3.5 [scrollbar-width:none]">
        {q ? (
          <>
            <p className="mb-2.5 text-[12px] font-bold text-[#7C3AED]">
              {results.length}件みつかりました
            </p>
            <div className="flex flex-col gap-2">
              {results.map((post) => (
                <Link
                  key={post.id}
                  href={`/post/${post.id}`}
                  className="flex gap-2.5 rounded-2xl bg-white p-3 shadow-[0_1px_6px_rgba(0,0,0,0.05)]"
                >
                  <SearchResultIcon platform={post.platform} />
                  <div className="min-w-0 flex-1">
                    <HighlightText
                      text={post.text}
                      query={q}
                      className="mb-1.5 line-clamp-2 text-[12px] font-medium leading-snug text-[#1E1B4B]"
                    />
                    {post.tags.length > 0 && (
                      <div className="mb-1 flex flex-wrap gap-1">
                        {post.tags.slice(0, 3).map((tag) => (
                          <Tag key={tag} label={tag} />
                        ))}
                      </div>
                    )}
                    <p className="text-[10px] text-[#9CA3AF]">{formatRelativeTime(post.created_at)}</p>
                  </div>
                </Link>
              ))}
            </div>
            {results.length === 0 && (
              <p className="mt-16 text-center text-[13px] text-[#9CA3AF]">
                「{q}」に一致する投稿が見つかりませんでした
              </p>
            )}
          </>
        ) : (
          <>
            {allTags.length > 0 && (
              <div className="mb-4">
                <p className="mb-2 text-[11px] font-bold text-[#6B7280]">最近保存したタグ</p>
                <div className="flex flex-wrap gap-1.5">
                  {allTags.map((tag) => (
                    <Link key={tag} href={`/search?q=${encodeURIComponent(tag)}`}>
                      <Tag label={tag} className="h-7 px-3 text-[12px] cursor-pointer" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {recentPosts && recentPosts.length > 0 && (
              <div>
                <p className="mb-2 text-[11px] font-bold text-[#6B7280]">最近保存した投稿</p>
                <div className="flex flex-col gap-2">
                  {recentPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
