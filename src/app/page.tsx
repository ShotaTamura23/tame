import { GoogleLoginButton } from "@/components/features/auth/GoogleLoginButton";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-white">
      {/* 右上の装飾ブロブ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-80"
        style={{
          background: "linear-gradient(135deg, #EDE9FE 0%, #FCE7F3 100%)",
        }}
      />

      {/* 浮遊デコレーション */}
      <div aria-hidden="true" className="pointer-events-none">
        <span className="absolute left-7 top-[60px] text-[18px]">⭐</span>
        <span
          className="absolute right-10 top-[90px] text-[22px]"
          style={{ color: "#A78BFA" }}
        >
          ✦
        </span>
        <span
          className="absolute left-[50px] top-[140px] text-[14px]"
          style={{ color: "#F9A8D4" }}
        >
          ●
        </span>
        <span
          className="absolute right-20 top-[48px] text-[12px]"
          style={{ color: "#FDE68A" }}
        >
          ◆
        </span>
        <span
          className="absolute right-6 top-[160px] text-[10px]"
          style={{ color: "#6EE7B7" }}
        >
          ■
        </span>
      </div>

      {/* メインコンテンツ */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
        {/* ロゴ */}
        <div className="mb-3 flex items-center gap-2.5">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-[14px]"
            style={{
              background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
            }}
          >
            <BookmarkIcon />
          </div>
          <span
            className="font-nunito text-[34px] font-black tracking-[-1px]"
            style={{
              background: "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Tame
          </span>
        </div>

        {/* タグライン */}
        <p className="mb-0 text-center text-[18px] font-bold leading-relaxed text-[#1E1B4B]">
          流れる投稿を、
          <br />
          ちゃんと読む。
        </p>

        {/* 波形SVG */}
        <svg
          className="my-7 w-full max-w-xs"
          viewBox="0 0 320 100"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="wg"
              x1="0"
              y1="0"
              x2="320"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <path
            d="M0 60 Q40 20 80 50 Q120 80 160 50 Q200 20 240 50 Q280 80 320 50 L320 100 L0 100 Z"
            fill="url(#wg)"
            opacity="0.15"
          />
          <path
            d="M0 70 Q40 30 80 60 Q120 90 160 60 Q200 30 240 60 Q280 90 320 60 L320 100 L0 100 Z"
            fill="url(#wg)"
            opacity="0.25"
          />
          <path
            d="M0 80 Q40 50 80 70 Q120 90 160 70 Q200 50 240 70 Q280 90 320 70 L320 100 L0 100 Z"
            fill="url(#wg)"
            opacity="0.9"
          />
        </svg>

        {/* Googleログインボタン */}
        <div className="w-full max-w-xs">
          <GoogleLoginButton />
        </div>

        {/* フッター */}
        <p className="mt-5 text-center text-[11px] text-[#6B7280]">
          <a href="/terms" className="text-[#7C3AED] hover:underline">
            利用規約
          </a>
          {" ｜ "}
          <a href="/privacy" className="text-[#7C3AED] hover:underline">
            プライバシーポリシー
          </a>
        </p>
      </div>
    </main>
  );
}

function BookmarkIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="white"
      aria-hidden="true"
    >
      <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-5 14l-4-4-4 4V5h12v12l-4-4z" />
    </svg>
  );
}
