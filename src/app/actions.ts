"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Platform, PostStatus } from "@/types";

async function getAuthUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/");
  return { supabase, user };
}

function sanitizeTags(tags: string[]): string[] {
  return tags
    .filter((t) => typeof t === "string")
    .map((t) => t.trim().slice(0, 20))
    .filter(Boolean)
    .slice(0, 5);
}

export async function savePost(data: {
  platform: Platform;
  url: string | null;
  text: string;
  memo: string | null;
  tags: string[];
}) {
  const { supabase, user } = await getAuthUser();

  let thumbnail_url: string | null = null;
  if (data.url) {
    const { fetchOgImage } = await import("@/lib/utils/og");
    thumbnail_url = await fetchOgImage(data.url);
  }

  const { error } = await supabase.from("saved_posts").insert({
    user_id: user.id,
    platform: data.platform,
    url: data.url,
    text: data.text,
    memo: data.memo,
    tags: sanitizeTags(data.tags),
    status: "unread",
    thumbnail_url,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/home");
  redirect("/home");
}

export async function updatePostStatus(id: string, status: PostStatus) {
  const { supabase, user } = await getAuthUser();
  await supabase
    .from("saved_posts")
    .update({ status })
    .eq("id", id)
    .eq("user_id", user.id);
  revalidatePath(`/post/${id}`);
  revalidatePath("/home");
}

export async function deletePost(id: string) {
  const { supabase, user } = await getAuthUser();
  await supabase
    .from("saved_posts")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);
  revalidatePath("/home");
  redirect("/home");
}

export async function updatePostMemo(id: string, memo: string) {
  const { supabase, user } = await getAuthUser();
  await supabase
    .from("saved_posts")
    .update({ memo })
    .eq("id", id)
    .eq("user_id", user.id);
  revalidatePath(`/post/${id}`);
}

export async function updatePostTags(id: string, tags: string[]) {
  const { supabase, user } = await getAuthUser();
  await supabase
    .from("saved_posts")
    .update({ tags: sanitizeTags(tags) })
    .eq("id", id)
    .eq("user_id", user.id);
  revalidatePath(`/post/${id}`);
}
