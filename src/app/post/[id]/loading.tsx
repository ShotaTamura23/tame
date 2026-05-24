import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="flex h-svh flex-col bg-[#F8F7FF]">
      <div className="flex flex-shrink-0 items-center justify-between border-b border-[#EDE9FE] bg-white px-4 py-3">
        <Skeleton className="h-11 w-11 rounded-full" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="flex-1 overflow-hidden px-4 py-4">
        <div className="mb-3 flex items-center gap-2">
          <Skeleton className="h-9 w-9 rounded-full" />
          <div className="flex-1">
            <Skeleton className="mb-1 h-4 w-28" />
            <Skeleton className="h-3 w-16" />
          </div>
          <Skeleton className="h-3 w-16" />
        </div>
        <Skeleton className="mb-1 h-3.5 w-full" />
        <Skeleton className="mb-1 h-3.5 w-full" />
        <Skeleton className="mb-1 h-3.5 w-4/5" />
        <Skeleton className="mb-3.5 h-3.5 w-3/5" />
        <Skeleton className="mb-3.5 h-[72px] w-full rounded-2xl" />
        <Skeleton className="mb-2 h-4 w-16" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-20 rounded-full" />
        </div>
      </div>
      <div className="flex gap-2 border-t border-[#EDE9FE] bg-white px-4 py-3 flex-shrink-0">
        <Skeleton className="h-[42px] flex-1 rounded-full" />
        <Skeleton className="h-[42px] flex-1 rounded-full" />
        <Skeleton className="h-[42px] flex-1 rounded-full" />
      </div>
    </div>
  );
}
