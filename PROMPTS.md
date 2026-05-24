# Tame PWAアプリ 初回セットアップ指示プロンプト
# ClaudeCodeのチャットにそのままコピペして使う

---

## 【STEP 1】プロジェクト初期化（最初にこれを実行）

```
以下の手順でTame PWAプロジェクトを初期化してください。

1. Next.js 15プロジェクトをセットアップ
   - TypeScript, Tailwind CSS, App Router, src/ディレクトリ構成
   - next-pwa, @supabase/supabase-js, @supabase/ssr, @anthropic-ai/sdk をインストール
   - clsx, tailwind-merge もインストール

2. PWAの基本設定
   - next.config.ts にnext-pwaの設定を追加
   - public/manifest.json を作成（share_target対応含む）
   - Tameのテーマカラー（#7C3AED）を設定

3. ディレクトリ構成を作成
   src/app/, src/components/ui/, src/components/features/, src/lib/supabase/, src/lib/claude/, src/hooks/, src/types/

4. 環境変数の雛形（.env.local.example）を作成
   NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, ANTHROPIC_API_KEY

5. Supabaseクライアント（client.ts, server.ts）を作成

完了後、npm run devで起動確認し、npm run typecheckでエラーがないことを確認してください。
```

---

## 【STEP 2】認証実装

```
TameアプリのGoogle OAuth認証を実装してください。

実装すべき内容：
1. src/app/page.tsx - ログイン画面
   - Tameロゴ（テキスト）
   - キャッチコピー「流れる投稿を、ちゃんと読む。」
   - 「Googleでログイン」ボタン（全幅・白背景・Googleアイコン付き）
   - 利用規約・プライバシーポリシーのリンク（フッター）
   - 背景色: #F5F3FF

2. src/app/auth/callback/route.ts - OAuthコールバック処理

3. src/middleware.ts - 認証が必要なルートの保護
   - /home, /search, /settings, /save は認証必須
   - 未認証の場合は/にリダイレクト

デザインは既存のモックアップ（白・ラベンダー・パープルの配色）に合わせてください。
実装後、npm run typecheckを必ず実行してください。
```

---

## 【STEP 3】DBスキーマ作成

```
SupabaseのDBスキーマを作成してください。

1. supabase/migrations/ に以下のテーブルを作成するSQLファイルを作成：

saved_posts テーブル：
- id: uuid (PK, gen_random_uuid())
- user_id: uuid (references auth.users, NOT NULL)
- platform: text ('x' | 'instagram' | 'threads')
- url: text (nullable)
- text: text (NOT NULL)
- memo: text (nullable)
- tags: text[] (default: {})
- status: text ('unread' | 'read' | 'later', default: 'unread')
- thumbnail_url: text (nullable)
- author_name: text (nullable)
- created_at: timestamptz (default: now())

2. RLSを必ず有効化し、user_id = auth.uid()のポリシーを設定
3. user_id, status, platform にインデックスを作成

Supabase CLIがあれば supabase db push を実行。
なければSQLをSupabaseダッシュボードで実行する手順を説明してください。
```

---

## 【STEP 4】ホーム画面実装

```
Tameのホーム画面を実装してください。

src/app/home/page.tsx および関連コンポーネントを作成：

【画面構成】
- ヘッダー: 「Tame」ロゴ（左）、未読件数バッジ（左下）
- 検索バー（全幅・ルーティングで/searchへ）
- フィルタータブ: すべて / X / Instagram / Threads / 未読
- 保存済みカードリスト（SavedPostCard コンポーネント）
- 保存0件のとき: エンプティステートを表示
- 下部ナビゲーション: ホーム / 検索 / 設定

【SavedPostCard の表示項目】
- SNSプラットフォームアイコン
- 投稿テキスト冒頭70文字（line-clamp-2）
- AIタグ（パープルのチップ）
- 保存日時（相対表示: 2時間前、昨日、等）
- 未読ドット（右上、status=unreadのとき表示）

【データ取得】
- Supabase から saved_posts を取得（createServerSupabaseClient使用）
- フィルターはURLのsearchParamsで管理

実装後、npm run typecheckを実行してエラーがないことを確認してください。
```

---

## 【STEP 5】保存モーダル実装

```
Tameの保存機能を実装してください。

【保存の動線A: シェアシート（Android PWA）】
src/app/save/page.tsx を作成：
- URLパラメータから url, text, title を受け取る
- 受け取ったコンテンツのプレビューを表示
- AIタグ自動生成を呼び出す（Claude API）
- 任意メモ入力欄
- 「保存する」ボタン → saved_posts に INSERT

【保存の動線B: ホームの「＋」ボタン】
- モーダルを開いてURLをペーストして保存

【Claude API でのタグ自動生成】
src/lib/claude/generateTags.ts を作成：
- 投稿テキストを受け取り、1〜3個の日本語タグを返す
- タグ例: マーケ, デザイン, SEO, MVP, キャリア, レシピ, 読書, etc.
- Server Actionまたは/api/generate-tagsルートとして実装
- ANTHROPIC_API_KEYはサーバーサイドのみで使用すること

実装後、npm run typecheckを実行してください。
```

---

## 【STEP 6】詳細・閲覧画面 + 検索画面

```
残りの主要画面を実装してください。

【詳細・閲覧画面】 src/app/post/[id]/page.tsx
- ヘッダー: 「←」戻るボタン + 「元の投稿を見る↗」リンク
- SNSアイコン + 投稿者名 + 投稿日時
- 投稿テキスト全文（読みやすい行間）
- 保存時のメモ（編集可能）
- AIタグ一覧（手動追加・削除可能）
- 下部固定ボタン: 「✓ 読んだ」「後で読む」「削除」
- 削除時は確認モーダルを表示

【検索画面】 src/app/search/page.tsx
- フォーカス済みの検索バー
- 検索前: 最近のタグ一覧 + 最近保存した投稿3件
- 検索後: 「○件見つかりました」+ 結果リスト（キーワードハイライト）
- Supabaseのilike検索でtext・memoを対象に検索

実装後、npm run typecheckを実行してください。
```

---

## 【STEP 7】設定画面 + 仕上げ

```
設定画面とPWA仕上げを行ってください。

【設定画面】 src/app/settings/page.tsx
- ユーザーアイコン + 名前 + メール
- 通知設定: 週次リマインダー ON/OFFトグル
- 連携SNS: X / Instagram / Threads の接続状態（表示のみ）
- プラン: Free / 「Proにアップグレード」ボタン
- ログアウトボタン（赤テキスト）

【オンボーディング】
- 初回ログイン後のみ表示する3枚スライド
- ローカルストレージで「表示済み」を管理

【PWA仕上げ】
- ボトムナビゲーションのsafe area対応（env(safe-area-inset-bottom)）
- ローディングスケルトンをホーム・詳細画面に追加
- エラーバウンダリを主要ページに追加

全実装完了後:
1. npm run build でビルドエラーがないことを確認
2. npm run typecheck で型エラーがないことを確認
3. use a subagent to review the codebase for security issues（セキュリティレビュー）
4. use a subagent to review UI components for mobile UX issues（UIレビュー）
```

---

## 【個別タスク】よく使う追加プロンプト集

### セキュリティチェック
```
use a subagent to review this project for security issues,
especially RLS settings, API key exposure, and auth flow.
```

### UIレビュー
```
use a subagent to review all UI components for mobile UX issues
and design token compliance.
```

### バグ修正
```
[エラーメッセージをここに貼る]
このエラーを修正してください。
src/[該当ファイル]を確認してroot causeを特定し、
修正後にnpm run typecheckとnpm run testで確認してください。
```

### 機能追加（例: Notionエクスポート）
```
plan mode で以下の機能追加を計画してください:
「読んだ投稿をNotionに1クリックでエクスポートする機能」

変更が必要なファイルをリストアップし、
実装計画をSPEC.mdに書き出してください。
実装はまだしないでください。
```
