import { cn } from "../lib/utils";
import { ReactNode } from "react";


/**
 * AppShell provides a responsive wrapper with gutters and max-width.
 * Usage:
 * <AppShell maxWidth="xl" withGutters={true}>
 *   <YourContent />
 * </AppShell>
 */

interface AppShellProps {
  children: ReactNode;
  className?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  withGutters?: boolean;
}

function AppShell({
  children,
  className,
  maxWidth = "xl",
  withGutters = true,
}: AppShellProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        withGutters && "px-4 sm:px-6 md:px-8",
        {
          "max-w-[640px]": maxWidth === "sm",
          "max-w-[768px]": maxWidth === "md",
          "max-w-[1024px]": maxWidth === "lg",
          "max-w-[1280px]": maxWidth === "xl",
          "max-w-[1536px]": maxWidth === "2xl",
          "max-w-full": maxWidth === "full",
        },
        className
      )}
    >
      {children}
    </div>
  );
}

export default AppShell;
