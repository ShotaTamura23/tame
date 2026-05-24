import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { BottomNav } from "@/components/ui/BottomNav";
import { LogoutButton } from "@/components/features/settings/LogoutButton";
export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/");

  const name = user.user_metadata?.full_name as string | undefined;
  const avatar = user.user_metadata?.avatar_url as string | undefined;
  const email = user.email ?? "";

  return (
    <div className="flex h-svh flex-col bg-[#F8F7FF]">
      {/* ヘッダー */}
      <header className="flex flex-shrink-0 items-center justify-between border-b border-[#EDE9FE] bg-white px-[18px] py-4">
        <h1 className="text-[20px] font-black text-[#1E1B4B]">設定</h1>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FEF3C7] text-[16px]">
          ☀️
        </div>
      </header>

      <main className="flex-1 space-y-2.5 overflow-y-auto p-3.5 [scrollbar-width:none]">
        {/* ユーザー情報 */}
        <div className="flex items-center gap-3 rounded-2xl bg-white p-4">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatar} alt={name ?? ""} className="h-12 w-12 rounded-full object-cover" />
          ) : (
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full text-xl text-white"
              style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
            >
              {name?.[0] ?? "U"}
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold text-[#1E1B4B]">{name ?? "ユーザー"}</p>
            <p className="truncate text-[12px] text-[#6B7280]">{email}</p>
          </div>
        </div>

        {/* 通知設定 */}
        <div className="overflow-hidden rounded-2xl bg-white">
          <div className="flex items-center gap-2 px-3.5 py-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EDE9FE] text-[14px]">🔔</div>
            <span className="text-[13px] font-black text-[#1E1B4B]">通知設定</span>
          </div>
          <div className="flex items-center justify-between border-t border-[#EDE9FE] px-3.5 py-2.5">
            <span className="text-[12px] font-semibold text-[#1E1B4B]">週次リマインダー</span>
            <div
              className="relative h-[22px] w-10 cursor-pointer rounded-full"
              style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
            >
              <div className="absolute right-0.5 top-0.5 h-[16px] w-[16px] rounded-full bg-white shadow" />
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#EDE9FE] px-3.5 py-2.5">
            <span className="text-[12px] font-semibold text-[#1E1B4B]">リマインダーの曜日・時刻</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-[#9CA3AF]">日曜 20:00</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </div>
        </div>

        {/* プラン */}
        <div className="overflow-hidden rounded-2xl bg-white">
          <div className="flex items-center gap-2 px-3.5 py-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FEF3C7] text-[14px]">👑</div>
            <span className="text-[13px] font-black text-[#1E1B4B]">プラン</span>
          </div>
          <div className="flex items-center justify-between border-t border-[#EDE9FE] px-3.5 py-2.5">
            <span className="text-[12px] font-semibold text-[#1E1B4B]">現在のプラン</span>
            <span className="text-[11px] text-[#9CA3AF]">Free</span>
          </div>
          <div className="px-3.5 pb-3 pt-1.5">
            <Link
              href="/pro"
              className="flex h-[38px] w-full items-center justify-center gap-1.5 rounded-full text-[13px] font-black text-white shadow-[0_3px_10px_rgba(124,58,237,0.3)]"
              style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
            >
              Proにアップグレード ✨
            </Link>
          </div>
        </div>

        {/* ログアウト */}
        <div className="rounded-2xl bg-white">
          <LogoutButton />
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
