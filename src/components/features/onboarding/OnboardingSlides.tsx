"use client";

import { useState, useEffect } from "react";

// TODO: Appleショートカットを作成後にIDを差し替える
// ショートカット仕様:
//   - トリガー: 「共有シートから受け取る」(SafariのWebページ・URLを対象)
//   - アクション: Safariで https://tame-topaz.vercel.app/save?url=[受け取ったURL] を開く
//   - ショートカット名: 「Tame」
const SHORTCUT_URL =
  process.env.NEXT_PUBLIC_SHORTCUT_URL ??
  "https://www.icloud.com/shortcuts/TODO";

const SLIDES = [
  {
    icon: "🔖",
    heading: "流れる投稿を、逃さない",
    body: "XやInstagram・Threadsで気になった投稿を、ワンタップで保存できます",
  },
  {
    icon: "📱",
    heading: "ホーム画面でまとめて閲覧",
    body: "複数のSNSで保存した投稿を、一つのリストで確認・管理できます",
  },
  {
    icon: "🤖",
    heading: "AIが自動でタグ付け",
    body: "保存した投稿の内容をAIが解析し、カテゴリタグを自動生成します",
  },
];

const IPHONE_STEPS = [
  { emoji: "⬇️", label: "ショートカットを入手", desc: "下のボタンからAppleショートカットをインストール" },
  { emoji: "↑", label: "共有ボタンを押す", desc: "XやThreadsの投稿でシェアボタンをタップ" },
  { emoji: "✅", label: "Tameを選ぶ", desc: "候補から「Tame」を選ぶと自動で保存されます" },
];

export function OnboardingSlides() {
  const [visible, setVisible] = useState(false);
  const [slide, setSlide] = useState(0);
  const [isIphone, setIsIphone] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("tame_onboarding_done");
    if (!seen) setVisible(true);
    setIsIphone(/iPhone/.test(navigator.userAgent));
  }, []);

  const totalSlides = isIphone ? 4 : 3;

  const finish = () => {
    localStorage.setItem("tame_onboarding_done", "1");
    setVisible(false);
  };

  const installShortcut = () => {
    window.open(SHORTCUT_URL, "_blank");
    finish();
  };

  if (!visible) return null;

  const dots = (
    <div className="flex justify-center gap-1.5 py-2.5">
      {Array.from({ length: totalSlides }).map((_, i) => (
        <div
          key={i}
          className="h-1.5 rounded-full transition-all"
          style={{
            width: i === slide ? "20px" : "6px",
            background:
              i === slide
                ? "linear-gradient(135deg, #7C3AED, #EC4899)"
                : "#EDE9FE",
          }}
        />
      ))}
    </div>
  );

  // スライド4：iPhoneショートカット説明
  if (slide === 3) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col bg-white">
        {/* スキップ */}
        <div className="flex justify-end px-4 pt-2.5">
          <button onClick={finish} className="text-[12px] font-bold text-[#6B7280]">
            スキップ
          </button>
        </div>

        {/* コンテンツ */}
        <div className="flex flex-1 flex-col overflow-y-auto px-6 pt-4">
          {/* バッジ */}
          <div className="mb-3 flex justify-center">
            <span className="rounded-full bg-[#EDE9FE] px-3 py-1 text-[11px] font-bold text-[#7C3AED]">
              iPhoneユーザーの方へ
            </span>
          </div>

          {/* タイトル */}
          <h2 className="mb-2 text-center text-[20px] font-black leading-snug text-[#1E1B4B]">
            シェアボタンから{"\n"}すぐ保存しよう
          </h2>
          <p className="mb-6 text-center text-[12px] leading-relaxed text-[#6B7280]">
            3ステップの初期設定で、{"\n"}XやThreadsのシェアボタンからTameに直接保存できます
          </p>

          {/* ステップ */}
          <div className="flex flex-col gap-3">
            {IPHONE_STEPS.map((step, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-2xl bg-[#F8F7FF] p-3.5"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white text-[20px] shadow-[0_1px_6px_rgba(0,0,0,0.08)]">
                  {step.emoji}
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-[#1E1B4B]">
                    <span className="mr-1.5 text-[11px] font-black text-[#7C3AED]">
                      Step {i + 1}
                    </span>
                    {step.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#6B7280]">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ドット */}
        {dots}

        {/* ボタン */}
        <div className="px-5 pt-2" style={{ paddingBottom: "max(env(safe-area-inset-bottom), 32px)" }}>
          <button
            onClick={installShortcut}
            className="mb-3 flex h-12 w-full items-center justify-center gap-1.5 rounded-full text-[15px] font-black text-white shadow-[0_4px_14px_rgba(124,58,237,0.3)]"
            style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
          >
            ⬇️ ショートカットをインストール
          </button>
          <button
            onClick={finish}
            className="w-full text-center text-[13px] font-semibold text-[#9CA3AF]"
          >
            あとでやる
          </button>
        </div>
      </div>
    );
  }

  // スライド1〜3（共通）
  const current = SLIDES[slide];
  const isLast = slide === totalSlides - 1;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white">
      {/* スキップ */}
      <div className="flex justify-end px-4 pt-2.5">
        <button onClick={finish} className="text-[12px] font-bold text-[#6B7280]">
          スキップ
        </button>
      </div>

      {/* イラスト */}
      <div className="flex flex-1 items-center justify-center">
        <div
          className="relative flex h-[200px] w-[200px] items-center justify-center rounded-full"
          style={{ background: "linear-gradient(135deg, #EDE9FE, #FCE7F3)" }}
        >
          <span className="text-[5rem]">{current.icon}</span>
          {slide === 0 && (
            <>
              <span className="absolute -left-7 -top-5 flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-white text-[22px] font-black shadow-[0_8px_24px_rgba(124,58,237,0.18)]">𝕏</span>
              <span className="absolute -right-7 -top-5 flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-white text-[22px] shadow-[0_8px_24px_rgba(124,58,237,0.18)]">📷</span>
              <span className="absolute -bottom-5 -left-7 flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-white text-[20px] font-black shadow-[0_8px_24px_rgba(124,58,237,0.18)]">𝕋</span>
            </>
          )}
          {slide === 2 && (
            <div className="absolute bottom-0 flex translate-y-1/2 gap-1">
              <span className="rounded-full bg-[#EDE9FE] px-2 py-0.5 text-[9px] font-bold text-[#7C3AED]">AIタグ</span>
              <span className="rounded-full bg-[#FCE7F3] px-2 py-0.5 text-[9px] font-bold text-[#DB2777]">デザイン</span>
              <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[9px] font-bold text-[#059669]">SEO</span>
            </div>
          )}
        </div>
      </div>

      {/* テキスト */}
      <div className="px-6 pb-2 text-center">
        <h2 className="mb-2 text-[20px] font-black leading-snug text-[#1E1B4B]">
          {current.heading}
        </h2>
        <p className="text-[12px] leading-relaxed text-[#6B7280]">{current.body}</p>
      </div>

      {/* ドット */}
      {dots}

      {/* ボタン */}
      <div className="px-5 pt-2" style={{ paddingBottom: "max(env(safe-area-inset-bottom), 32px)" }}>
        <button
          onClick={() => (isLast ? finish() : setSlide(slide + 1))}
          className="flex h-12 w-full items-center justify-center gap-1.5 rounded-full text-[15px] font-black text-white shadow-[0_4px_14px_rgba(124,58,237,0.3)]"
          style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
        >
          {isLast ? "Tameで読む →" : "次へ →"}
        </button>
      </div>
    </div>
  );
}
