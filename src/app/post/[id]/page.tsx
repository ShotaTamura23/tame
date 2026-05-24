import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { StatusActions } from "@/components/features/post/StatusActions";
import { MemoEditor } from "@/components/features/post/MemoEditor";
import { TagEditor } from "@/components/features/post/TagEditor";
import { formatRelativeTime } from "@/lib/utils/time";

type Props = { params: Promise<{ id: string }> };

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/");

  const { data: post } = await supabase
    .from("saved_posts")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!post) notFound();

  const platformLabel =
    post.platform === "x"
      ? "𝕏"
      : post.platform === "instagram"
        ? "📷"
        : "𝕋";

  return (
    <div className="flex h-svh flex-col bg-[#F8F7FF]">
      {/* ヘッダー */}
      <header className="flex flex-shrink-0 items-center justify-between border-b border-[#EDE9FE] bg-white px-4 py-3">
        <Link
          href="/home"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F8F7FF]"
          aria-label="戻る"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>

        {post.url ? (
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[12px] font-bold text-[#7C3AED]"
          >
            元の投稿を見る
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        ) : (
          <span />
        )}
      </header>

      {/* 本文 */}
      <main className="flex-1 overflow-y-auto px-4 py-4 [scrollbar-width:none]">
        {/* 著者行 */}
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-[16px] font-black text-white">
            {platformLabel}
          </div>
          <div className="flex-1 min-w-0">
            {post.author_name && (
              <p className="text-[13px] font-bold text-[#1E1B4B]">{post.author_name}</p>
            )}
            <p className="text-[11px] text-[#9CA3AF]">{post.platform}</p>
          </div>
          <p className="text-[11px] text-[#9CA3AF]">{formatRelativeTime(post.created_at)}</p>
        </div>

        {/* OGサムネイル */}
        {post.thumbnail_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.thumbnail_url}
            alt=""
            className="mb-3.5 w-full rounded-xl object-cover"
            style={{ maxHeight: 200 }}
          />
        )}

        {/* 本文テキスト */}
        <p className="mb-3.5 whitespace-pre-wrap text-[13px] leading-[1.7] text-[#1E1B4B]">
          {post.text}
        </p>

        {/* メモ（編集可能） */}
        <MemoEditor id={post.id} initialMemo={post.memo} />

        {/* AIタグ（編集可能） */}
        <TagEditor id={post.id} initialTags={post.tags} />
      </main>

      <StatusActions id={post.id} currentStatus={post.status} />
    </div>
  );
}
