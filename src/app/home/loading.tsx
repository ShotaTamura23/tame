import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="flex h-svh flex-col bg-[#F8F7FF]">
      <div className="flex-shrink-0 bg-white px-[18px] py-3">
        <Skeleton className="mb-3 h-7 w-16" />
        <Skeleton className="mb-3 h-9 w-full" />
        <div className="flex gap-2">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-7 w-16 rounded-full" />
          ))}
        </div>
      </div>
      <div className="flex-1 space-y-2 p-3.5">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-20 w-full rounded-2xl" />
        ))}
      </div>
      <div className="flex-shrink-0 border-t border-[#EDE9FE] bg-white">
        <div className="h-[54px]" />
        <div style={{ height: "env(safe-area-inset-bottom)" }} />
      </div>
    </div>
  );
}
