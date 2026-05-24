# Tame プロジェクト

SNSの「あとで読む」問題を解決するPWAアプリ。
X・Instagram・Threadsの投稿をワンタップで保存し、AIタグで整理、週次リマインダーで消費を促す。

## 技術スタック

- **フロント**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **バックエンド/DB/認証**: Supabase
- **AI**: Anthropic Claude API（タグ自動生成）
- **ホスティング**: Vercel
- **PWA**: next-pwa

## よく使うコマンド

```bash
npm run dev          # 開発サーバー起動（localhost:3000）
npm run build        # ビルド
npm run lint         # ESLint
npm run typecheck    # 型チェック（tsc --noEmit）
npm run test         # Vitest
npm run test:ui      # Vitest UI
```

## コードスタイル

- ESModules（import/export）のみ使用。requireは禁止
- コンポーネントはnamed exportを使う（default exportはpage.tsxのみ）
- Server ComponentsをデフォルトとしClient Componentは最小限に
- Tailwindのクラスはcn()ユーティリティでまとめる
- 型はinterfaceよりtypeを優先
- anyは禁止。unknownを使う

## ディレクトリ構成

```
src/
  app/              # App Router pages
  components/
    ui/             # 汎用UIコンポーネント
    features/       # 機能別コンポーネント（save/, home/, detail/）
  lib/
    supabase/       # Supabaseクライアント・型定義
    claude/         # Claude API呼び出し
    utils/          # 汎用ユーティリティ
  hooks/            # カスタムフック
  types/            # 型定義
```

## デザイントークン

- 背景: #F5F3FF（薄いラベンダー）
- アクセント: #7C3AED（パープル）
- グラデーション: from-purple-600 to-pink-500
- フォント: システムフォント（Noto Sans JP）
- スマホ縦表示（375px）が基準

## DB（Supabase）

テーブル: `saved_posts`（id, user_id, platform, url, text, memo, tags, status, created_at）
RLS: user_id = auth.uid() で行レベルセキュリティを必ず設定すること

## IMPORTANT ルール

- コンポーネント作成後は必ずnpm run typecheckを実行
- DBスキーマ変更時はsupabase/migrations/に必ずマイグレーションファイルを作成
- 環境変数は.env.localにのみ記載。コードにハードコードしない
- ユーザーデータへのアクセスは必ずRLSを通すこと（直接サービスキーを使わない）

## デザイン

実装時は必ず @tame-all-screens.html を参照すること。
カラー・余白・コンポーネントの形・フォントサイズを忠実に再現する。