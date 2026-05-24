import { cn } from "@/lib/utils/cn";

type TagVariant = "purple" | "pink" | "green" | "yellow";

type TagProps = {
  label: string;
  variant?: TagVariant;
  className?: string;
};

const variantClasses: Record<TagVariant, string> = {
  purple: "bg-[#EDE9FE] text-[#7C3AED]",
  pink:   "bg-[#FCE7F3] text-[#DB2777]",
  green:  "bg-[#ECFDF5] text-[#059669]",
  yellow: "bg-[#FEF3C7] text-[#D97706]",
};

export function Tag({ label, variant = "purple", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-[9px] py-[2px] text-[10px] font-bold",
        variantClasses[variant],
        className
      )}
    >
      {label}
    </span>
  );
}
