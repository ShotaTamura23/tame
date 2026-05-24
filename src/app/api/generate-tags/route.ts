import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ tags: [] }, { status: 401 });

    const body = (await request.json()) as { text?: unknown };
    const text = typeof body.text === "string" ? body.text : "";
    if (!text.trim()) return NextResponse.json({ tags: [] });

    const client = new Anthropic();
    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 80,
      messages: [
        {
          role: "user",
          content: `以下の投稿に1〜3個の日本語タグをカンマ区切りで出力してください。タグ例: マーケ, デザイン, SEO, MVP, キャリア, レシピ, 読書, AI, テック, ビジネス。他のテキストは不要。\n\n${text.slice(0, 500)}`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") return NextResponse.json({ tags: [] });

    const tags = content.text
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 3);

    return NextResponse.json({ tags });
  } catch {
    return NextResponse.json({ tags: [] }, { status: 500 });
  }
}
