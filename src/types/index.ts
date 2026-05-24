export type Platform = "x" | "instagram" | "threads";
export type PostStatus = "unread" | "read" | "later";

export type SavedPost = {
  id: string;
  user_id: string;
  platform: Platform;
  url: string | null;
  text: string;
  memo: string | null;
  tags: string[];
  status: PostStatus;
  thumbnail_url: string | null;
  author_name: string | null;
  created_at: string;
};
