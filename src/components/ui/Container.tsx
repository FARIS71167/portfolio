import { cn } from "@/lib/utils";

/**
 * Simple max-width + padding wrapper used by every section.
 * Change `max-w-content` (in tailwind.config.ts) to resize the
 * whole site's content width in one place.
 */
export default function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-content px-5 sm:px-10", className)}>
      {children}
    </div>
  );
}
