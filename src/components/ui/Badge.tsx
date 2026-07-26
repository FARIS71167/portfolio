import { cn } from "@/lib/utils";

export default function Badge({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "accent";
}) {
  return (
    <span
      className={cn(
        "rounded-sm border px-3 py-1.5 text-[13.5px]",
        variant === "default" &&
          "border-line-strong bg-paper-elevated text-ink",
        variant === "accent" &&
          "border-accent bg-accent/10 text-accent-deep"
      )}
    >
      {children}
    </span>
  );
}
