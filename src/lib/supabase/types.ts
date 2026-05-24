import type { SavedPost } from "@/types";

type InsertPost = {
  id?: string;
  created_at?: string;
  user_id: string;
  platform: SavedPost["platform"];
  url?: string | null;
  text: string;
  memo?: string | null;
  tags?: string[];
  status?: SavedPost["status"];
  thumbnail_url?: string | null;
  author_name?: string | null;
};

export type Database = {
  public: {
    Tables: {
      saved_posts: {
        Row: SavedPost;
        Insert: InsertPost;
        Update: Partial<Omit<SavedPost, "id" | "user_id">>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
