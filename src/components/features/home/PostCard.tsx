import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import { formatRelativeTime } from "@/lib/utils/time";
import type { SavedPost } from "@/types";

export function PostCard({ post }: { post: SavedPost }) {
  const isUnread = post.status === "unread";

  return (
    <Link
      href={`/post/${post.id}`}
      className="flex gap-2.5 rounded-2xl bg-white p-3 shadow-[0_1px_6px_rgba(0,0,0,0.05)]"
    >
      <PlatformIcon platform={post.platform} />

      <div className="min-w-0 flex-1">
        <p className="mb-1.5 line-clamp-2 text-[12px] font-medium leading-snug text-[#1E1B4B]">
          {post.text}
        </p>
        {post.tags.length > 0 && (
          <div className="mb-1 flex flex-wrap gap-1">
            {post.tags.slice(0, 3).map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        )}
        <p className="text-[10px] text-[#9CA3AF]">
          {formatRelativeTime(post.created_at)}
        </p>
      </div>

      {isUnread && (
        <div className="mt-1 h-[7px] w-[7px] flex-shrink-0 rounded-full bg-[#7C3AED]" />
      )}
    </Link>
  );
}

function PlatformIcon({ platform }: { platform: SavedPost["platform"] }) {
  if (platform === "x")
    return (
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-black text-[16px] font-black text-white">
        𝕏
      </div>
    );
  if (platform === "instagram")
    return (
      <div
        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[18px]"
        style={{
          background:
            "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",
        }}
      >
        📷
      </div>
    );
  return (
    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-black text-[16px] font-black text-white">
      𝕋
    </div>
  );
}
