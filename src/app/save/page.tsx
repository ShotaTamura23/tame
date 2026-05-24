import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SaveForm } from "@/components/features/save/SaveForm";
import { ManualSaveInput } from "@/components/features/save/ManualSaveInput";
import type { Platform } from "@/types";

type Props = {
  searchParams: Promise<{
    url?: string;
    text?: string;
    title?: string;
    platform?: string;
  }>;
};

function detectPlatform(url: string | undefined): Platform {
  if (!url) return "x";
  if (url.includes("instagram.com")) return "instagram";
  if (url.includes("threads.net")) return "threads";
  return "x";
}

export default async function SavePage({ searchParams }: Props) {
  const params = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/");

  const url = params.url ?? null;
  const text = params.text ?? params.title ?? "";
  const platform = detectPlatform(url ?? undefined);

  return (
    <div className="flex min-h-svh flex-col bg-[#F8F7FF]">
      {/* ヘッダー */}
      <header className="flex items-center justify-between border-b border-[#EDE9FE] bg-white px-4 py-3">
        <Link href="/home" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F8F7FF]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <h1 className="text-[17px] font-black text-[#1E1B4B]">
          <span>✦</span> Tameに保存 <span>✦</span>
        </h1>
        <div className="w-8" />
      </header>

      <div className="flex flex-col gap-4 p-5">
        {/* プレビュー */}
        {(text || url) && (
          <div className="flex gap-2.5 rounded-2xl bg-[#F8F7FF] p-2.5">
            <div className="flex h-[60px] w-[60px] flex-shrink-0 items-center justify-center rounded-xl text-[28px]"
              style={{ background: "linear-gradient(135deg, #C4B5FD, #FCA5A5)" }}>
              {platform === "instagram" ? "📷" : platform === "threads" ? "𝕋" : "𝕏"}
            </div>
            <div className="min-w-0 flex-1">
              {text && (
                <p className="line-clamp-3 text-[11px] font-medium leading-snug text-[#1E1B4B]">
                  {text}
                </p>
              )}
              {url && (
                <p className="mt-1 flex items-center gap-1 text-[10px] text-[#9CA3AF]">
                  🔗 {url.slice(0, 40)}…
                </p>
              )}
            </div>
          </div>
        )}

        {/* URLパラメータがない場合は手動入力フォームを表示 */}
        {!text && !url ? (
          <ManualSaveInput />
        ) : (
          <SaveForm text={text} url={url} platform={platform} />
        )}
      </div>
    </div>
  );
}
