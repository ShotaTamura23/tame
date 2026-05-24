-- saved_posts テーブル作成
create table public.saved_posts (
  id            uuid        default gen_random_uuid() primary key,
  user_id       uuid        references auth.users(id) on delete cascade not null,
  platform      text        not null check (platform in ('x', 'instagram', 'threads')),
  url           text,
  text          text        not null,
  memo          text,
  tags          text[]      not null default '{}',
  status        text        not null default 'unread' check (status in ('unread', 'read', 'later')),
  thumbnail_url text,
  author_name   text,
  created_at    timestamptz not null default now()
);

-- RLS を有効化
alter table public.saved_posts enable row level security;

-- ポリシー: 本人データのみ操作可能
create policy "select_own" on public.saved_posts for select using (auth.uid() = user_id);
create policy "insert_own" on public.saved_posts for insert with check (auth.uid() = user_id);
create policy "update_own" on public.saved_posts for update using (auth.uid() = user_id);
create policy "delete_own" on public.saved_posts for delete using (auth.uid() = user_id);

-- インデックス
create index saved_posts_user_id_idx  on public.saved_posts (user_id);
create index saved_posts_status_idx   on public.saved_posts (status);
create index saved_posts_platform_idx on public.saved_posts (platform);
