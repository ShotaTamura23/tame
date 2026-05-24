"use client";

import { useState, useEffect } from "react";

const SLIDES = [
  {
    icon: "🔖",
    surrounding: ["𝕏", "📷", "𝕋"],
    heading: "流れる投稿を、逃さない",
    body: "XやInstagram・Threadsで気になった投稿を、ワンタップで保存できます",
  },
  {
    icon: "📱",
    surrounding: [],
    heading: "ホーム画面でまとめて閲覧",
    body: "複数のSNSで保存した投稿を、一つのリストで確認・管理できます",
  },
  {
    icon: "🤖",
    surrounding: [],
    heading: "AIが自動でタグ付け",
    body: "保存した投稿の内容をAIが解析し、カテゴリタグを自動生成します",
  },
];

export function OnboardingSlides() {
  const [visible, setVisible] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const seen = localStorage.getItem("tame_onboarded");
    if (!seen) setVisible(true);
  }, []);

  const finish = () => {
    localStorage.setItem("tame_onboarded", "1");
    setVisible(false);
  };

  if (!visible) return null;

  const current = SLIDES[slide];
  const isLast = slide === SLIDES.length - 1;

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
      <div className="flex justify-center gap-1.5 py-2.5">
        {SLIDES.map((_, i) => (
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
