# Tame - ClaudeCode セットアップ一式

## このフォルダの内容

```
tame-claude-code/
├── CLAUDE.md              # ClaudeCodeが毎回読むプロジェクトコンテキスト
├── PROMPTS.md             # 開発STEPごとの指示プロンプト集
└── .claude/
    ├── settings.json      # 権限・フック設定
    ├── skills/
    │   ├── pwa-nextjs/    # PWA構築パターン
    │   ├── supabase-auth/ # Supabase認証・DBパターン
    │   └── ui-component/  # UIコンポーネントパターン
    ├── agents/
    │   ├── security-reviewer.md  # セキュリティレビュー専門エージェント
    │   └── ui-reviewer.md        # UIレビュー専門エージェント
    └── rules/
        ├── typescript.md  # TypeScriptルール（.ts/.tsx全体に適用）
        └── database.md    # DBルール（supabase/**に適用）
```

## セットアップ手順

### 1. プロジェクトフォルダを作成してファイルを配置

```bash
mkdir tame
cd tame

# このフォルダの内容をそのままコピー
cp -r /path/to/tame-claude-code/CLAUDE.md .
cp -r /path/to/tame-claude-code/.claude .
```

### 2. ClaudeCodeを起動

```bash
claude
```

### 3. PROMPTS.md を参照しながら順番に開発

PROMPTS.md の【STEP 1】から順番にプロンプトをコピペして実行。

## 開発の進め方

- **STEP 1〜7を順番に実行**することで、MVPが完成します
- 各STEPの最後に `npm run typecheck` が自動実行されます（hooksで設定済み）
- セキュリティ・UIレビューは subagents が担当します

## Supabase の事前設定（ClaudeCode起動前に行う）

1. https://supabase.com でプロジェクト作成
2. Authentication → Providers → Google を有効化
3. OAuth 2.0 クライアントID・シークレットを設定
4. `.env.local` に環境変数を設定：
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ANTHROPIC_API_KEY=sk-ant-...
   ```
