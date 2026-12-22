import { cn } from "@/lib/utils";

type MonogramAvatarProps = {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
};

const sizes = {
  sm: "size-10 text-sm",
  md: "size-14 text-base",
  lg: "size-20 text-xl",
  xl: "size-28 text-3xl md:size-32 md:text-4xl",
};

/** RG monogram avatar. */
export function MonogramAvatar({ size = "md", className }: MonogramAvatarProps) {
  return (
    <div
      aria-label="Roshan Gamage monogram"
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-full border border-border bg-gradient-to-br from-primary/30 via-card to-accent font-heading font-bold text-foreground shadow-[inset_0_0_0_1px_oklch(1_0_0/8%)]",
        sizes[size],
        className
      )}
    >
      <span aria-hidden className="absolute inset-0 bg-grid opacity-40" />
      <span className="relative tracking-[0.08em]">RG</span>
    </div>
  );
}
