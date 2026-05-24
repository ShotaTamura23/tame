import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="flex h-svh flex-col bg-[#F8F7FF]">
      <div className="flex-shrink-0 border-b border-[#EDE9FE] bg-white px-4 py-3">
        <Skeleton className="mb-2.5 h-6 w-12" />
        <Skeleton className="h-[38px] w-full rounded-xl" />
      </div>
      <div className="flex-1 space-y-2 p-3.5">
        <div className="mb-4">
          <Skeleton className="mb-2 h-4 w-24" />
          <div className="flex flex-wrap gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-7 w-16 rounded-full" />
            ))}
          </div>
        </div>
        <Skeleton className="mb-2 h-4 w-28" />
        {[...Array(3)].map((_, i) => (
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
