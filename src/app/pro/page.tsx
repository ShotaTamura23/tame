import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function ProPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/");

  return (
    <div className="flex h-svh flex-col bg-[#F8F7FF]">
      {/* ヘッダー */}
      <header className="flex flex-shrink-0 items-center gap-2.5 border-b border-[#EDE9FE] bg-white px-4 py-3">
        <Link
          href="/settings"
          className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#F8F7FF]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <h1 className="text-[16px] font-black text-[#1E1B4B]">プランを選ぶ</h1>
      </header>

      {/* コンテンツ */}
      <main className="flex-1 overflow-y-auto p-3.5 [scrollbar-width:none]">
        {/* ヒーロー */}
        <div className="mb-4 text-center">
          <div className="mb-1.5 text-[40px]">🎉</div>
          <h2 className="text-[20px] font-black text-[#1E1B4B]">Proで制限なし</h2>
          <p className="mt-1 text-[12px] text-[#6B7280]">もっと保存して、もっと読もう</p>
        </div>

        {/* プラン比較 */}
        <div className="mb-4 flex gap-2">
          {/* Free */}
          <div className="flex-1 overflow-hidden rounded-2xl bg-white">
            <div className="border-b border-[#EDE9FE] px-3 py-2.5 text-center">
              <p className="text-[15px] font-black text-[#1E1B4B]">Free</p>
            </div>
            {[
              { label: "保存", val: "月50件まで" },
              { label: "AIタグ", val: "あり" },
              { label: "検索", val: "基本のみ" },
              { label: "通知", val: "なし" },
              { label: "Notion", val: "なし" },
            ].map(({ label, val }) => (
              <div key={label} className="flex items-center justify-between border-b border-[#EDE9FE] px-3 py-[7px] last:border-0">
                <span className="text-[11px] text-[#6B7280]">{label}</span>
                <span className="text-[11px] font-bold text-[#1E1B4B]">{val}</span>
              </div>
            ))}
          </div>

          {/* Pro */}
          <div className="flex-1 overflow-hidden rounded-2xl border-2 border-[#7C3AED] bg-white shadow-[0_4px_20px_rgba(124,58,237,0.15)]">
            <div className="border-b border-[#EDE9FE] px-3 py-2 text-center">
              <span
                className="mb-0.5 inline-block rounded-full px-2 py-0.5 text-[9px] font-bold text-white"
                style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
              >
                おすすめ
              </span>
              <p className="text-[15px] font-black text-[#7C3AED]">Pro</p>
            </div>
            {[
              { label: "保存", val: "制限なし", purple: true },
              { label: "AIタグ", val: "あり", green: true },
              { label: "検索", val: "全文検索", purple: true },
              { label: "通知", val: "週次リマインド", green: true },
              { label: "Notion", val: "Coming Soon", soon: true },
            ].map(({ label, val, purple, green, soon }) => (
              <div key={label} className="flex items-center justify-between border-b border-[#EDE9FE] px-3 py-[7px] last:border-0">
                <span className="text-[11px] text-[#6B7280]">{label}</span>
                {soon ? (
                  <span className="rounded-full bg-[#FEF3C7] px-1.5 py-0.5 text-[9px] font-bold text-[#D97706]">
                    Coming Soon
                  </span>
                ) : (
                  <span className={`text-[11px] font-bold ${purple ? "text-[#7C3AED]" : green ? "text-[#059669]" : "text-[#1E1B4B]"}`}>
                    {val}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 料金 */}
        <div className="mb-3.5 text-center">
          <p>
            <span className="text-[32px] font-black text-[#7C3AED]">¥ 490</span>
            <span className="text-[14px] text-[#6B7280]"> / 月</span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#9CA3AF]">¥4,900 / 年（2ヶ月分お得）</p>
        </div>

        {/* アップグレードボタン */}
        <button
          className="mb-2.5 flex h-12 w-full items-center justify-center gap-1.5 rounded-full text-[15px] font-black text-white shadow-[0_4px_14px_rgba(124,58,237,0.3)]"
          style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
        >
          Proにアップグレード ✨
        </button>
        <p className="mb-1 text-center text-[12px] font-semibold text-[#9CA3AF]">今はしない</p>
        <p className="text-center text-[10px] text-[#9CA3AF]">いつでもキャンセル可能</p>
      </main>
    </div>
  );
}
